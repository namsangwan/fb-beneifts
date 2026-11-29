import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const publicJsonUrl = new URL("../public/data/benefits.json", import.meta.url);

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${path}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, {
      headers: { accept: path === "/api/benefits" ? "application/json" : "text/html" },
    }),
    {
      ASSETS: {
        fetch: async (request) => {
          const url = new URL(request.url);
          if (url.pathname === "/data/benefits.json") {
            return new Response(await readFile(publicJsonUrl), {
              headers: { "content-type": "application/json; charset=utf-8" },
            });
          }
          return new Response("Not found", { status: 404 });
        },
      },
      BENEFITS_JSON_URL: "/data/benefits.json",
      IMAGES: {
        input() {
          throw new Error("image optimization is not used in this test");
        },
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the benefit radar shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>카페할인 모아<\/title>/i);
  assert.match(html, /카페할인 모아/);
  assert.doesNotMatch(html, /카카오페이|굿딜/);
  // 웹 화면 골격: 내 관심/전체 탭, 검색, 설정, 필터(간식 포함 4종·LG U+ 표기)
  assert.match(html, /내 관심/);
  assert.match(html, /role="tablist"/);
  assert.match(html, /브랜드, 혜택 검색/);
  assert.match(html, /aria-label="설정"/);
  for (const label of ["커피", "베이커리", "간식", "기타", "브랜드 이벤트", "LG U\\+"]) {
    assert.match(html, new RegExp(`>${label}<`));
  }
  assert.match(html, /name="viewport"/);
});

test("serves the generated benefit JSON through the API", async () => {
  const response = await render("/api/benefits");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^application\/json\b/i);

  const payload = await response.json();
  assert.equal(payload.schemaVersion, 1);
  assert.ok(Array.isArray(payload.benefits));
  assert.ok(payload.benefits.length > 0);
  assert.ok(
    payload.benefits.every((benefit) =>
      ["naverpay", "toss", "brand", "skt", "kt", "lguplus"].includes(benefit.provider),
    ),
  );
  assert.ok(
    payload.benefits.every((benefit) => ["커피", "베이커리", "간식", "기타"].includes(benefit.category)),
  );
  // M포인트 표시 규칙은 tests/collector-rules.test.mjs의 고정 입력으로 검증한다.
  // 여기서는 저장된 JSON에 특정 혜택이 있는지에 기대지 않고 계약만 확인한다.
  assert.equal(new Set(payload.benefits.map((benefit) => benefit.id)).size, payload.benefits.length);
  assert.ok(
    payload.benefits.every(
      (benefit) =>
        typeof benefit.title === "string" &&
        typeof benefit.source === "string" &&
        (benefit.validUntil == null || /^\d{4}-\d{2}-\d{2}$/.test(benefit.validUntil)),
    ),
  );
  assert.ok(
    payload.benefits.every(
      (benefit) => !/배달의민족|배민/.test(`${benefit.brand} ${benefit.title} ${benefit.valueText}`),
    ),
  );
  assert.doesNotMatch(JSON.stringify(payload.sources), /배달의민족|배민/);
  assert.ok(payload.benefits.every((benefit) => !("raw" in benefit)));
  assert.ok(payload.benefits.every((benefit) => !("sourceHash" in benefit) && !("collectedAt" in benefit)));
});

test("serves AdMob app-ads.txt at the root", async () => {
  const response = await render("/app-ads.txt");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/plain\b/i);
  assert.equal(
    await response.text(),
    "google.com, pub-1118126864738967, DIRECT, f08c47fec0942fa0\n",
  );
});

test("serves the privacy policy pages", async () => {
  for (const path of ["/privacy", "/privacy/", "/nsw-privacy-policy.html"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
    const html = await response.text();
    assert.match(html, /<title>개인정보처리방침<\/title>/);
    assert.match(html, /출시한 아래 앱과 관련 웹 서비스/);
    assert.match(html, /Google LLC/);
    assert.match(html, /nsw\.dev\.help@gmail\.com/);
    // Google Play는 스토어 등록정보와 같은 개발자 이름과 앱 이름이 방침에 있어야 한다.
    assert.match(html, /개발자 <strong>nsw<\/strong>/);
    for (const app of ["커피 할인 모아", "ttamok", "Jump Jam", "LH 공공임대 알림"]) {
      assert.ok(html.includes(`<li>${app}</li>`), `앱 이름 누락: ${app}`);
    }
    // 개인 이름은 넣지 않는다.
    assert.doesNotMatch(html, /남상완/);
  }

  const legacy = await render("/privacy/2018-11-16");
  assert.equal(legacy.status, 200);
  assert.match(await legacy.text(), /2018년 11월 16일/);
});
