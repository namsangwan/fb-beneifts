// 개인정보처리방침 페이지. 2026-11-29부터 이 Worker에서 제공한다.
//
// - PRIVACY_POLICY_HTML: 개발자 nsw가 출시한 모든 앱·웹에 공통으로 쓰는 방침.
//   Google Play는 방침에 스토어 등록정보와 같은 개발자 이름·앱 이름이 있어야 한다(2026-11-29 반려).
//   앱을 새로 출시하면 "적용 대상"의 앱 목록과 footer, tests/rendered-html.test.mjs에 이름을 추가한다.
//   /privacy 와 예전 GitHub Pages 파일 이름 /nsw-privacy-policy.html 에서 제공한다.
// - LEGACY_PRIVACY_POLICY_HTML: 2018-11-16 시행 방침. GitHub Pages(namsangwan.github.com)에 있던 파일 그대로.
//   /privacy/2018-11-16 에서 "이전 방침"으로 제공한다.
//
// 내용을 바꾸려면 문자열을 고치고 웹 배포로 반영한다. 방침을 바꿀 때는 시행 7일 전에 알린다.
export const LEGACY_PRIVACY_POLICY_HTML = `
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml" lang="ko" xml:lang="ko">
<head>
    <meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, minimum-scale=1.0, user-scalable=no, target-densitydpi=medium-dpi" />
    <title>개인정보처리방침</title>
    <style type="text/css">
body,p,h1,h2,h3,h4,h5,h6,ul,ol,li,dl,dt,dd,table,th,td,form,fieldset,legend,input,textarea,button{
	font-size:12px;font-weight:normal;line-height:1.25em;font-family:"나눔고딕",NanumGothic,sans-serif;margin:0;padding:0;-webkit-text-size-adjust:none}
ul, ol {list-style: none;}
img {border:0 none;}
a {text-decoration: none;}
.pTitle {
	position:relative;height:43px;line-height:42px; overflow:hidden;
	border-bottom:1px solid #000000; text-align:center;color:#ffffff;font-size:16px;text-shadow: -1px -1px 0 #343434;
	background-color:#373737;
    background-image: -moz-linear-gradient(#616161,#1c1c1c );
    background-image: -webkit-gradient(linear,right top, right bottom, color-stop(0,#616161),color-stop(100%,#1c1c1c ));
	background-image: -o-linear-gradient(#616161,#1c1c1c );
	}
.privacyBox {position:relative;padding:10px;}
.privacyBox ul li{color:#666666;line-height:160%;}
.privacyBox ul li.ruleTit{color:#333333;}
.mt10 {margin-top:10px;}
.mb10 {margin-bottom:10px;}
.ruleTxt{ display:block; padding-left:5px;}
.aT1 {color:#666666;}
.btnBox {position:relative;text-align:center;margin:20px 0;}
.privBtn {
	padding:10px 70px 10px; border-radius:10px;	border:1px solid #b9b9d7;
	border:1px solid #488ecb;font-size:1.3em;	font-weight:bold;color:#ffffff;text-shadow: -1px -1px 0 #4e93cc;
	background-color:#5fa1d8;
	background-image: -moz-linear-gradient(#71b2e6,#5092cc);
    background-image: -webkit-gradient(linear,right top, right bottom, color-stop(0,#71b2e6),color-stop(100%,#5092cc ));
	background-image: -o-linear-gradient(#71b2e6,#5092cc );
	}
</style>
</head>
<body>
<div>
    <div class="privacyBox">
        <ul>
            <li class="ruleTit">본 서비스는 nsw(이하 '회사'는) 고객님의 개인정보를 중요시하며, '정보통신망 이용촉진 및 정보보호'에 관한 법률을 준수하고 있습니다.</li>
            <li class="ruleTit">회사는 개인정보처리방침을 통하여 고객님께서 제공하시는 개인정보가 어떠한 용도와 방식으로 이용되고 있으며, 개인정보보호를 위해 어떠한 조치가 취해지고 있는지 알려드립니다. </li>
            <br/>
            <li class="ruleTit">■ 수집하는 개인정보 항목</li>
            <li class="ruleTit">회사는 서비스 운영 및 이용을 위해 아래와 같은 개인정보를 처리하고 있으며, 다음의 목적 이외의 용도로는 이용하지 않습니다.</li>
            <li class="ruleTit">-수집항목 : 디바이스 UUID </li>
            <li class="ruleTit">-개인정보 수집방법 : 앱 최초 접속 시, 알림 켬 설정시 수집 </li>
            <br/>
            <li class="ruleTit">■ 개인정보의 수집 및 이용목적</li>
            <li class="ruleTit">회사는 수집한 개인정보를 다음의 목적을 위해 활용합니다.</li>
            <li class="ruleTit">-서비스 이용 : 원활한 앱 서비스 이용  </li>
            <li class="ruleTit">-마케팅 및 광고에 활용 : 이벤트 등 광고성 정보 전달, 회원의 서비스 이용에 대한 통계 </li>
            <br/>
            <li class="ruleTit">■ 개인정보의 보유 및 이용기간</li>
            <li class="ruleTit">원칙적으로, 개인정보 수집 및 이용목적이 달성된 후에는 해당 정보를 지체 없이 파기합니다. 단, 관계법령의 규정에 의하여 보존할 필요가 있는 경우 회사는 아래와 같이 관계법령에서 정한 일정한 기간 동안 회원정보를 보관합니다.</li>
            <li class="ruleTit">-보존 항목 : 디바이스 UUID </li>
            <li class="ruleTit">-보존 목적 : 앱 이용/운영</li>
            <li class="ruleTit">-보존 기간 : 해당 앱 삭제 후 즉시</li>
            <br/>
            <li class="ruleTit">■ 개인정보의 파기절차 및 방법</li>
            <li class="ruleTit">회사는 원칙적으로 개인정보 수집 및 이용목적이 달성된 후에는 해당 정보를 지체없이 파기합니다. 파기절차 및 방법은 다음과 같습니다.</li>
            <li class="ruleTit">-파기 절차 : 수집된 정보는 목적이 달성된 후 내부 방침 및 기타 관련 법령에 의한 정보보호 사유에 따라(보유 및 이용기간 참조) 일정 기간 저장된 후 파기되어집니다. 별도 DB로 옮겨진 개인정보는 법률에 의한 경우가 아니고서는 보유되어지는 이외의 다른 목적으로 이용되지 않습니다. </li>
            <li class="ruleTit">-파기 방법 : 전자적 파일형태로 저장된 개인정보는 기록을 재생할 수 없는 기술적 방법을 사용하여 삭제합니다. </li>
            <br/>
            <li class="ruleTit">■ 개인정보 제공</li>
            <li class="ruleTit">회사는 이용자의 개인정보를 원칙적으로 외부에 제공하지 않습니다. 다만, 아래의 경우에는 예외로 합니다.</li>
            <li class="ruleTit">-이용자들이 사전에 동의한 경우</li>
            <li class="ruleTit">-법령의 규정에 의거하거나, 수사 목적으로 법령에 정해진 절차와 방법에 따라 수사기관의 요구가 있는 경우</li>
            <br/>
            <li class="ruleTit">■ 이용자 및 법정대리인의 권리와 그 행사방법</li>
            <li class="ruleTit">-이용자는 언제든지 등록되어 있는 자신의 개인정보를 삭제할 수 있습니다. </li>
            <li class="ruleTit">-이용자들의 개인정보는 해당 앱 삭제로 언제든지 개인정보 삭제 및 탈퇴가 가능합니다. 혹은 개인정보관리책임자에게 이메일로 연락하시면 지체없이 조치하겠습니다.</li>
            <li class="ruleTit">-귀하가 개인정보의 오류에 대한 정정을 요청하신 경우에는 정정을 완료하기 전까지 당해 개인정보를 이용 또는 제공하지 않습니다. </li>
            <li class="ruleTit">-회사는 이용자의 요청에 의해 해지 또는 삭제된 개인정보는 '회사가 수집하는 개인정보의 보유 및 이용기간'에 명시된 바에 따라 처리하고 그 외의 용도로 열람 또는 이용할 수 없도록 처리하고 있습니다.</li>
            <br/>
            <li class="ruleTit">■ 개인정보에 관한 민원서비스</li>
            <li class="ruleTit">회사는 고객의 개인정보를 보호하고 개인정보와 관련한 불만을 처리하기 위하여 아래와 같이 관련 부서 및 개인정보관리책임자를 지정하고 있습니다.</li>
            <li class="ruleTit">-고객서비스담당 부서 : nsw team</li>
            <li class="ruleTit">-개인정보관리책임자 성명 : 남상완</li>
            <li class="ruleTit">-이메일 : nswiner@gmail.com</li>
            <br/>
            <li class="ruleTit">■ 개인정보 처리방침 변경</li>
            <li class="ruleTit">-개인정보처리방침은 시행일로부터 적용되며, 법령 및 방침에 따른 변경내용의 추가, 삭제 및 정정이 있는 경우에는 변경사항의 시행 7일 전부터 공지사항을 통하여 고지할 것입니다.</li>
            <li class="ruleTit">-본 개인정보처리방침은 2018년 11월 16일부터 적용 됩니다.</li>
        </ul>
    </div>
</div>
</body>
</html>
`;

export const PRIVACY_POLICY_HTML = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>개인정보처리방침</title>
<meta name="description" content="개발자 nsw가 Google Play에 출시한 앱(커피 할인 모아, ttamok, Jump Jam, LH 공공임대 알림)의 개인정보처리방침">
<style>
  :root {
    --bg: #f7f6f3;
    --surface: #ffffff;
    --text: #1f2421;
    --muted: #5c6460;
    --line: #e3e1db;
    --accent: #1b7c63;
    --accent-soft: #e6f2ee;
  }
  @media (prefers-color-scheme: dark) {
    :root {
      --bg: #141716;
      --surface: #1c201e;
      --text: #e8ebe9;
      --muted: #a3aba7;
      --line: #2e3431;
      --accent: #5cc6a5;
      --accent-soft: #1f2e29;
    }
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif;
    font-size: 16px;
    line-height: 1.7;
    word-break: keep-all;
    overflow-wrap: anywhere;
  }
  main { max-width: 760px; margin: 0 auto; padding: 40px 16px 64px; }
  header { margin-bottom: 28px; }
  .eyebrow { margin: 0 0 6px; color: var(--accent); font-size: 14px; font-weight: 700; }
  h1 { margin: 0 0 12px; font-size: 28px; line-height: 1.3; }
  .lead { margin: 0; color: var(--muted); }
  .meta { margin-top: 16px; display: flex; flex-wrap: wrap; gap: 8px; }
  .meta span { background: var(--accent-soft); color: var(--accent); border-radius: 999px; padding: 2px 12px; font-size: 14px; }
  .summary {
    background: var(--surface); border: 1px solid var(--line); border-radius: 14px;
    padding: 18px 20px; margin-bottom: 28px;
  }
  .summary h2 { margin-top: 0; }
  .ident { display: grid; grid-template-columns: max-content 1fr; gap: 6px 16px; margin: 0; }
  .ident dt { font-weight: 700; color: var(--muted); }
  .ident dd { margin: 0; }
  .ident ul { margin: 0; padding-left: 18px; }
  .summary ul { margin: 0; padding-left: 20px; }
  nav ol { margin: 0 0 32px; padding-left: 20px; columns: 2; column-gap: 32px; color: var(--muted); font-size: 15px; }
  @media (max-width: 560px) { nav ol { columns: 1; } }
  nav a { color: inherit; }
  section { padding: 22px 0; border-top: 1px solid var(--line); }
  h2 { font-size: 19px; margin: 0 0 10px; line-height: 1.4; }
  p { margin: 0 0 10px; }
  ul, ol { margin: 0 0 10px; padding-left: 22px; }
  li { margin: 2px 0; }
  a { color: var(--accent); }
  .table-wrap { overflow-x: auto; margin: 8px 0 12px; }
  table { width: 100%; border-collapse: collapse; font-size: 15px; background: var(--surface); }
  th, td { border: 1px solid var(--line); padding: 8px 10px; text-align: left; vertical-align: top; }
  th { background: var(--accent-soft); font-weight: 700; white-space: nowrap; }
  /* 칸이 많은 표는 좁은 화면에서 글자가 세로로 쪼개지지 않게 최소 폭을 두고 표 안에서 옆으로 넘긴다. */
  table.wide { min-width: 560px; }
  table.wider { min-width: 720px; }
  .scroll-hint { display: none; color: var(--muted); font-size: 13px; margin: 0 0 4px; }
  @media (max-width: 720px) { .scroll-hint { display: block; } }
  .note { color: var(--muted); font-size: 14px; }
  footer { margin-top: 32px; color: var(--muted); font-size: 14px; }
</style>
</head>
<body>
<main>
  <header>
    <h1>개인정보처리방침</h1>
    <p class="lead">
      이 개인정보처리방침은 Google Play 개발자 <strong>nsw</strong>(이하 "운영자")가 출시한 아래 앱과 관련 웹 서비스(이하 "서비스")에
      공통으로 적용됩니다. 운영자는 「개인정보 보호법」 등 관련 법령을 지키며, 이 방침으로 서비스가 어떤 정보를
      어떻게 다루는지 알려드립니다.
    </p>
    <div class="meta"><span>시행일 2026년 11월 29일</span><span>회원가입 없음</span></div>
  </header>

  <div class="summary" id="apps">
    <h2>적용 대상</h2>
    <dl class="ident">
      <dt>개발자</dt>
      <dd>nsw (Google Play 개발자 이름)</dd>
      <dt>앱</dt>
      <dd>
        <ul>
          <li>커피 할인 모아</li>
          <li>ttamok</li>
          <li>Jump Jam</li>
          <li>LH 공공임대 알림</li>
        </ul>
      </dd>
      <dt>문의</dt>
      <dd><a href="mailto:nsw.dev.help@gmail.com">nsw.dev.help@gmail.com</a></dd>
    </dl>
  </div>

  <div class="summary">
    <h2>한눈에 보기</h2>
    <ul>
      <li>서비스는 회원가입이나 로그인이 없고, 이름·전화번호·이메일 같은 정보를 받지 않습니다.</li>
      <li>앱 설정과 이용 기록은 이용자의 기기(웹은 브라우저) 안에만 저장되며 운영자에게 전송되지 않습니다.</li>
      <li>앱의 광고는 Google AdMob이 제공하며, 이 과정에서 Google이 광고 ID 등 기기 정보를 처리합니다.</li>
      <li>서비스가 사용하는 서버(Cloudflare)는 접속 처리와 보안을 위해 IP 주소 등 접속 기록을 짧은 기간 보관합니다.</li>
    </ul>
  </div>

  <nav aria-label="목차">
    <ol>
      <li><a href="#items">처리하는 정보와 목적</a></li>
      <li><a href="#device">기기에만 저장되는 정보</a></li>
      <li><a href="#retention">보유 기간과 파기</a></li>
      <li><a href="#third-party">제3자 제공</a></li>
      <li><a href="#outsourcing">처리 위탁과 국외 이전</a></li>
      <li><a href="#permissions">앱 권한</a></li>
      <li><a href="#rights">이용자의 권리와 행사 방법</a></li>
      <li><a href="#children">아동의 개인정보</a></li>
      <li><a href="#security">안전성 확보 조치</a></li>
      <li><a href="#links">외부 링크</a></li>
      <li><a href="#contact">개인정보 보호책임자</a></li>
      <li><a href="#remedy">권익침해 구제 방법</a></li>
      <li><a href="#changes">방침의 변경</a></li>
    </ol>
  </nav>

  <section id="items">
    <h2>1. 처리하는 정보와 목적</h2>
    <p>운영자가 직접 수집해 보관하는 개인정보는 없습니다. 다만 서비스를 제공하는 과정에서 아래 정보가 자동으로 생성되어 처리됩니다.</p>
    <div class="table-wrap">
      <table class="wide">
        <thead>
          <tr><th>구분</th><th>항목</th><th>목적</th><th>처리 주체</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>광고 (앱)</td>
            <td>광고 ID, IP 주소, 기기·OS 정보, 앱 정보, 광고 노출·클릭 기록, 대략적인 위치(IP 기반)</td>
            <td>광고 제공, 광고 성과 측정, 부정 클릭 방지</td>
            <td>Google LLC (AdMob)</td>
          </tr>
          <tr>
            <td>서비스 접속</td>
            <td>IP 주소, 접속 일시, 요청 주소, 브라우저·앱 정보(User-Agent)</td>
            <td>서비스 정보 전송, 오류 확인, 악의적 접근 차단</td>
            <td>Cloudflare, Inc.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="note">운영자는 위 정보를 이용해 특정 개인을 식별하지 않으며, 다른 정보와 결합하지 않습니다.</p>
  </section>

  <section id="device">
    <h2>2. 기기에만 저장되는 정보</h2>
    <p>다음 정보는 서비스 이용 편의를 위해 이용자의 기기 안에만 저장되며, 운영자의 서버로 전송되지 않습니다.</p>
    <ul>
      <li>앱 설정값(예: 관심 항목, 필터, 검색어)</li>
      <li>이용자가 앱에서 직접 표시한 항목(예: 즐겨찾기, 숨김·사용 표시)</li>
      <li>알림 사용 여부와 알림 방식, 이미 알림을 보낸 항목</li>
      <li>오프라인에서 보여주기 위해 받아 둔 데이터</li>
    </ul>
    <p>앱의 알림은 기기에서 필요한 정보를 받아 와 기기 안에서 판단해 표시합니다. 별도의 푸시 서버나 기기 식별값을 사용하지 않습니다.</p>
  </section>

  <section id="retention">
    <h2>3. 보유 기간과 파기</h2>
    <ul>
      <li><strong>기기에 저장된 정보</strong>: 앱을 삭제하거나 앱의 초기화 기능(있는 경우)을 사용하면 삭제됩니다. 웹은 브라우저의 사이트 데이터를 지우면 삭제됩니다.</li>
      <li><strong>서버 접속 기록</strong>: Cloudflare의 보관 정책에 따라 짧은 기간(수일) 보관된 뒤 자동으로 삭제됩니다.</li>
      <li><strong>광고 관련 정보</strong>: Google의 보관 정책에 따릅니다. 자세한 내용은 <a href="https://policies.google.com/privacy?hl=ko" rel="noopener">Google 개인정보처리방침</a>에서 확인할 수 있습니다.</li>
    </ul>
    <p>운영자가 직접 보관하는 개인정보는 없으므로 별도의 파기 절차를 두지 않습니다. 향후 정보를 보관하게 되면 목적이 달성된 즉시 복구할 수 없는 방법으로 파기하고 이 방침에 알리겠습니다.</p>
  </section>

  <section id="third-party">
    <h2>4. 제3자 제공</h2>
    <p>운영자는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 특별한 규정이 있거나, 수사기관이 법령에 정해진 절차에 따라 요구하는 경우에는 예외로 합니다.</p>
  </section>

  <section id="outsourcing">
    <h2>5. 처리 위탁과 국외 이전</h2>
    <p>서비스는 아래 해외 사업자의 서비스를 이용하며, 이 과정에서 정보가 국외로 전송·처리됩니다.</p>
    <p class="scroll-hint">표를 옆으로 밀어 모든 칸을 볼 수 있습니다.</p>
    <div class="table-wrap">
      <table class="wider">
        <thead>
          <tr><th>이전받는 자</th><th>국가</th><th>이전 항목</th><th>이전 시기·방법</th><th>이용 목적</th><th>보유 기간</th></tr>
        </thead>
        <tbody>
          <tr>
            <td>Google LLC<br><span class="note">policies.google.com/privacy</span></td>
            <td>미국</td>
            <td>광고 ID, IP 주소, 기기·앱 정보, 광고 노출·클릭 기록</td>
            <td>앱에서 광고를 불러올 때 네트워크로 전송</td>
            <td>광고 제공·측정</td>
            <td>Google 정책에 따름</td>
          </tr>
          <tr>
            <td>Cloudflare, Inc.<br><span class="note">cloudflare.com/privacypolicy</span></td>
            <td>미국 등 Cloudflare 데이터센터 소재국</td>
            <td>IP 주소, 접속 일시, 요청 주소, User-Agent</td>
            <td>앱·웹이 서버에 정보를 요청할 때 네트워크로 전송</td>
            <td>서비스 제공, 보안</td>
            <td>Cloudflare 정책에 따름(수일)</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>국외 이전을 원하지 않는 경우 앱 이용을 중단하고 삭제하시면 됩니다. 광고 ID는 아래 7항의 방법으로 삭제하거나 재설정할 수 있습니다.</p>
  </section>

  <section id="permissions">
    <h2>6. 앱 권한</h2>
    <div class="table-wrap">
      <table>
        <thead><tr><th>권한</th><th>용도</th><th>필수 여부</th></tr></thead>
        <tbody>
          <tr><td>인터넷</td><td>서비스 정보 조회, 광고 표시</td><td>필수</td></tr>
          <tr><td>알림</td><td>앱 알림 표시 (Android 13 이상에서 허용을 요청)</td><td>선택. 거부해도 다른 기능은 그대로 쓸 수 있습니다</td></tr>
          <tr><td>광고 ID</td><td>Google AdMob 광고 제공</td><td>기기 설정에서 삭제 가능</td></tr>
        </tbody>
      </table>
    </div>
    <p>위치, 연락처, 사진, 카메라 등 그 밖의 권한은 사용하지 않습니다. 앱에 따라 다른 권한이 필요해지면 해당 권한을 요청하기 전에 용도를 안내하고 이 방침에 반영합니다.</p>
  </section>

  <section id="rights">
    <h2>7. 이용자의 권리와 행사 방법</h2>
    <p>이용자는 언제든지 개인정보의 열람·정정·삭제·처리정지를 요구할 수 있습니다. 서비스 특성상 아래 방법으로 바로 행사할 수 있습니다.</p>
    <ul>
      <li><strong>기기에 저장된 설정 삭제</strong>: 앱의 초기화 기능(있는 경우) 또는 앱 삭제. 웹은 브라우저의 사이트 데이터 삭제.</li>
      <li><strong>광고 ID 삭제·재설정</strong>: Android 기기의 설정 &gt; Google(또는 개인정보 보호) &gt; 광고에서 광고 ID를 삭제하거나 재설정할 수 있습니다. 메뉴 이름은 기기마다 다를 수 있습니다.</li>
      <li><strong>알림 끄기</strong>: 앱 설정 또는 기기의 앱 알림 설정.</li>
    </ul>
    <p>그 밖의 요청은 아래 개인정보 보호책임자에게 이메일로 보내 주시면 지체 없이 처리하겠습니다. 법정대리인이나 위임을 받은 대리인을 통해서도 요청할 수 있습니다.</p>
  </section>

  <section id="children">
    <h2>8. 아동의 개인정보</h2>
    <p>서비스는 만 14세 미만 아동을 대상으로 하지 않으며, 아동의 개인정보를 알면서 수집하지 않습니다.</p>
  </section>

  <section id="security">
    <h2>9. 안전성 확보 조치</h2>
    <ul>
      <li>개인정보를 수집·보관하지 않도록 서비스를 설계하고, 설정은 기기 안에만 저장합니다.</li>
      <li>앱·웹과 서버 사이의 통신은 HTTPS로 암호화합니다.</li>
      <li>서버 운영 계정은 운영자만 접근할 수 있도록 관리합니다.</li>
    </ul>
  </section>

  <section id="links">
    <h2>10. 외부 링크</h2>
    <p>서비스 화면의 외부 링크(예: 원문 페이지, 지도)를 누르면 해당 사이트로 이동합니다. 이동한 사이트의 개인정보 처리는 그 사이트의 방침을 따릅니다.</p>
  </section>

  <section id="contact">
    <h2>11. 개인정보 보호책임자</h2>
    <ul>
      <li>개인정보 보호 담당: 개발자 nsw</li>
      <li>문의 이메일: <a href="mailto:nsw.dev.help@gmail.com">nsw.dev.help@gmail.com</a></li>
    </ul>
    <p>개인정보와 관련한 문의, 불만, 피해 구제는 위 연락처로 보내 주세요.</p>
  </section>

  <section id="remedy">
    <h2>12. 권익침해 구제 방법</h2>
    <p>개인정보 침해에 대한 신고나 상담이 필요한 경우 아래 기관에 문의할 수 있습니다.</p>
    <ul>
      <li>개인정보침해신고센터: (국번없이) 118, <a href="https://privacy.kisa.or.kr" rel="noopener">privacy.kisa.or.kr</a></li>
      <li>개인정보분쟁조정위원회: 1833-6972, <a href="https://www.kopico.go.kr" rel="noopener">www.kopico.go.kr</a></li>
      <li>대검찰청 사이버수사과: (국번없이) 1301, <a href="https://www.spo.go.kr" rel="noopener">www.spo.go.kr</a></li>
      <li>경찰청 사이버수사국: (국번없이) 182, <a href="https://ecrm.police.go.kr" rel="noopener">ecrm.police.go.kr</a></li>
    </ul>
  </section>

  <section id="changes">
    <h2>13. 방침의 변경</h2>
    <p>이 방침을 바꾸는 경우 시행 7일 전부터 이 페이지에 알립니다. 이용자의 권리에 중요한 변경이 있으면 30일 전에 알립니다.</p>
    <ul>
      <li>시행일: 2026년 11월 29일</li>
      <li>이전 방침: <a href="/privacy/2018-11-16">2018년 11월 16일 시행본</a></li>
    </ul>
  </section>

  <footer>개발자 nsw · 커피 할인 모아 · ttamok · Jump Jam · LH 공공임대 알림 · 시행일 2026년 11월 29일</footer>
</main>
</body>
</html>
`;
