// Privacy policy (site information page, linked from the footer and from the app's Privacy dialog).
// Includes the external-transmission notice required in Japan (電気通信事業法の外部送信規律).
// Update `modified` and the dates at the end when the content changes (for example when a service is added),
// and the app's own summary (`privacy.body` in public/noteflash/index.html) and README in the same change.
const ISSUES = "https://github.com/ktkwmr/NoteFlash/issues";
const CLOUDFLARE = "https://www.cloudflare.com/privacypolicy/";

export default {
  slug: "privacy",
  schemaType: "WebPage",
  modified: "2026-12-10",
  en: {
    title: "Privacy Policy",
    heading: "Privacy policy",
    nav: "Privacy policy",
    description:
      "How NoteFlash handles information: the game runs in your browser, records saved in your browser, external services (Cloudflare), and analytics without cookies. No accounts and no ads.",
    body: () => `
<p class="lead">This policy explains how NoteFlash (https://ktkwmr.com/noteflash/, "this site") handles information. In short: the game runs in your browser, your answers and records are not sent anywhere, and there are no accounts, ads, or tracking cookies.</p>

<nav class="toc" aria-label="Contents"><b>Contents</b><ol>
  <li><a href="#app">What you do in the app</a></li>
  <li><a href="#storage">Data saved in your browser</a></li>
  <li><a href="#external">Information sent to external services</a></li>
  <li><a href="#cookies">Cookies</a></li>
  <li><a href="#third-party">Sharing with third parties</a></li>
  <li><a href="#contact">Contact</a></li>
  <li><a href="#changes">Changes to this policy</a></li>
</ol></nav>

<h2 id="app">1. What you do in the app</h2>
<p>The questions, your answers, scores, and sounds are all made and judged in your browser. They are never sent to our server or to anyone else. This site has no accounts, and we do not ask for your name, email address, or other personal information.</p>

<h2 id="storage">2. Data saved in your browser</h2>
<p>The following data is saved in your browser's storage on your device (localStorage and the cache of the app's files). It is not sent to us.</p>
<ul>
  <li><b>Settings:</b> key labels, hints, colors, volume, and sound effects.</li>
  <li><b>Records:</b> the best score and rank of each stage, daily challenge scores, and how often you missed or were slow on each note (used for "Practice weak notes").</li>
  <li><b>App files:</b> the pages of this site you have opened, so the app starts quickly and works offline.</li>
</ul>
<p>“Reset all records” in Settings removes the records. To delete everything, clear this site's data (site data, cookies, and storage for ktkwmr.com) in your browser settings.</p>

<h2 id="external">3. Information sent to external services</h2>
<p>When you use this site, your browser sends information to the following services. This list also serves as the notice of external transmission required under Japan's Telecommunications Business Act.</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">Service (operator)</th><th scope="col">When</th><th scope="col">Information sent</th><th scope="col">Purpose</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a> (Cloudflare, Inc.)</th><td data-label="When:">Every page and file request</td><td data-label="Information sent:">IP address, browser information (user agent), requested URL, date and time</td><td data-label="Purpose:">Hosting this site, security, and access logs for operation</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a> (Cloudflare, Inc.)</th><td data-label="When:">Every page view</td><td data-label="Information sent:">IP address, browser information (user agent), the URL of the page, referrer, page load time. No cookies are used.</td><td data-label="Purpose:">Counting page views, without identifying or tracking individual visitors</td></tr>
    </tbody>
  </table>
</div>
<p>Your answers, scores, and records are not included in any of these.</p>

<h2 id="cookies">4. Cookies</h2>
<p>This site does not use cookies for analytics or advertising, and it shows no ads.</p>

<h2 id="third-party">5. Sharing with third parties</h2>
<p>We do not collect personal information that identifies you, and we do not sell or provide it to third parties, except where required by law.</p>

<h2 id="contact">6. Contact</h2>
<p>For questions about this policy, please email <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> or open an issue on <a href="${ISSUES}" rel="noopener">GitHub Issues</a>. See <a href="../about/">about this site</a> for the operator.</p>

<h2 id="changes">7. Changes to this policy</h2>
<p>We may update this policy when the site changes, for example when we add or remove a service. The updated policy applies from the time it is posted on this page.</p>
<p>Effective: December 10, 2026</p>
`,
  },
  ja: {
    title: "プライバシーポリシー",
    heading: "プライバシーポリシー",
    nav: "プライバシーポリシー",
    description:
      "NoteFlash のプライバシーポリシー。ゲームはブラウザの中で動くこと、ブラウザに保存する記録、外部への送信（Cloudflare）、Cookie を使わないアクセス解析について。アカウント・広告はありません。",
    body: () => `
<p class="lead">NoteFlash（https://ktkwmr.com/noteflash/、以下「本サイト」）での情報の取り扱いについて説明します。要点は、ゲームはブラウザの中で動き、答えや記録をどこにも送らないこと、アカウント・広告・追跡用の Cookie がないことです。</p>

<nav class="toc" aria-label="目次"><b>目次</b><ol>
  <li><a href="#app">アプリで行うこと</a></li>
  <li><a href="#storage">ブラウザに保存するデータ</a></li>
  <li><a href="#external">外部への情報の送信</a></li>
  <li><a href="#cookies">Cookie</a></li>
  <li><a href="#third-party">第三者への提供</a></li>
  <li><a href="#contact">お問い合わせ</a></li>
  <li><a href="#changes">改定</a></li>
</ol></nav>

<h2 id="app">1. アプリで行うこと</h2>
<p>問題・答え・得点・音は、すべてブラウザの中で作り、判定します。運営者のサーバーやほかの誰にも送りません。本サイトにはアカウントがなく、名前・メールアドレスなどの個人情報はお聞きしません。</p>

<h2 id="storage">2. ブラウザに保存するデータ</h2>
<p>次のデータを、お使いの端末のブラウザ（localStorage とアプリのファイルのキャッシュ）に保存します。運営者には送られません。</p>
<ul>
  <li><b>設定:</b> 鍵盤の表示、ヒント、色、音量、効果音。</li>
  <li><b>記録:</b> ステージごとの最高得点・ランク、デイリーチャレンジの得点、音ごとのまちがえ・遅れの回数（「苦手な音を練習」に使います）。</li>
  <li><b>アプリのファイル:</b> 開いたことのある本サイトのページ（すばやく起動し、オフラインでも使えるようにするため）。</li>
</ul>
<p>記録は設定の「記録をすべてリセット」で消せます。すべてを消すには、ブラウザの設定で本サイト（ktkwmr.com）のデータ（サイトデータ・Cookie・ストレージ）を消してください。</p>

<h2 id="external">3. 外部への情報の送信</h2>
<p>本サイトを利用すると、お使いのブラウザから次のサービスに情報が送信されます。この一覧は、電気通信事業法の外部送信規律にもとづく公表を兼ねています。</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">送信先（運営者）</th><th scope="col">送信するとき</th><th scope="col">送信する情報</th><th scope="col">目的</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a>（Cloudflare, Inc.）</th><td data-label="送信するとき:">ページ・ファイルを読み込むたび</td><td data-label="送信する情報:">IP アドレス、ブラウザの情報（ユーザーエージェント）、要求した URL、日時</td><td data-label="目的:">本サイトの配信、セキュリティ、運営のためのアクセスログ</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a>（Cloudflare, Inc.）</th><td data-label="送信するとき:">ページを開くたび</td><td data-label="送信する情報:">IP アドレス、ブラウザの情報（ユーザーエージェント）、ページの URL、参照元、ページの読み込み時間。Cookie は使いません。</td><td data-label="目的:">ページの閲覧数を数えるため（個人を特定・追跡しません）</td></tr>
    </tbody>
  </table>
</div>
<p>答え・得点・記録は、どの送信にも含まれません。</p>

<h2 id="cookies">4. Cookie</h2>
<p>本サイトは、アクセス解析や広告のための Cookie を使いません。広告も表示しません。</p>

<h2 id="third-party">5. 第三者への提供</h2>
<p>個人を特定できる情報は集めておらず、法令にもとづく場合を除き、第三者に販売・提供しません。</p>

<h2 id="contact">6. お問い合わせ</h2>
<p>このポリシーについてのご質問は、<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> へのメール、または <a href="${ISSUES}" rel="noopener">GitHub Issues</a> でお送りください。運営者については<a href="../about/">運営者情報</a>をご覧ください。</p>

<h2 id="changes">7. 改定</h2>
<p>サービスの追加・削除など、本サイトの変更に合わせてこのポリシーを改定することがあります。改定後のポリシーは、このページに掲載した時点から適用します。</p>
<p>制定: 2026年12月10日</p>
`,
  },
  ko: {
    title: "개인정보 처리방침",
    heading: "개인정보 처리방침",
    nav: "개인정보 처리방침",
    description:
      "NoteFlash의 개인정보 처리방침. 게임은 브라우저 안에서 동작하고, 기록은 브라우저에 저장되며, 외부 전송(Cloudflare)과 쿠키를 쓰지 않는 접속 분석에 대해. 계정과 광고는 없습니다.",
    body: () => `
<p class="lead">NoteFlash(https://ktkwmr.com/noteflash/, 이하 '이 사이트')의 정보 처리 방법을 설명합니다. 요점은 게임이 브라우저 안에서 동작하고, 답과 기록을 어디에도 보내지 않으며, 계정·광고·추적용 쿠키가 없다는 것입니다.</p>

<nav class="toc" aria-label="목차"><b>목차</b><ol>
  <li><a href="#app">앱에서 하는 일</a></li>
  <li><a href="#storage">브라우저에 저장하는 데이터</a></li>
  <li><a href="#external">외부로 보내는 정보</a></li>
  <li><a href="#cookies">쿠키</a></li>
  <li><a href="#third-party">제3자 제공</a></li>
  <li><a href="#contact">문의</a></li>
  <li><a href="#changes">개정</a></li>
</ol></nav>

<h2 id="app">1. 앱에서 하는 일</h2>
<p>문제, 답, 점수, 소리는 모두 브라우저 안에서 만들고 판정합니다. 운영자의 서버나 다른 누구에게도 보내지 않습니다. 이 사이트에는 계정이 없으며, 이름·메일 주소 등의 개인 정보를 묻지 않습니다.</p>

<h2 id="storage">2. 브라우저에 저장하는 데이터</h2>
<p>다음 데이터를 사용하시는 기기의 브라우저(localStorage와 앱 파일의 캐시)에 저장합니다. 운영자에게 보내지 않습니다.</p>
<ul>
  <li><b>설정:</b> 건반 표시, 힌트, 색, 음량, 효과음.</li>
  <li><b>기록:</b> 스테이지별 최고 점수·등급, 데일리 챌린지 점수, 음마다 틀리거나 늦은 횟수('약한 음 연습하기'에 씁니다).</li>
  <li><b>앱 파일:</b> 연 적이 있는 이 사이트의 페이지(빠르게 시작하고 오프라인에서도 쓸 수 있도록).</li>
</ul>
<p>기록은 설정의 '기록 모두 초기화'로 지울 수 있습니다. 모두 지우려면 브라우저 설정에서 이 사이트(ktkwmr.com)의 데이터(사이트 데이터·쿠키·저장소)를 지우세요.</p>

<h2 id="external">3. 외부로 보내는 정보</h2>
<p>이 사이트를 이용하면 브라우저에서 다음 서비스로 정보가 전송됩니다.</p>
<div class="table-wrap">
  <table class="text stack">
    <thead><tr><th scope="col">서비스(운영자)</th><th scope="col">보내는 때</th><th scope="col">보내는 정보</th><th scope="col">목적</th></tr></thead>
    <tbody>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare</a>(Cloudflare, Inc.)</th><td data-label="보내는 때:">페이지·파일을 불러올 때마다</td><td data-label="보내는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 요청한 URL, 날짜와 시간</td><td data-label="목적:">이 사이트의 제공, 보안, 운영을 위한 접속 기록</td></tr>
      <tr><th scope="row"><a href="${CLOUDFLARE}" rel="noopener">Cloudflare Web Analytics</a>(Cloudflare, Inc.)</th><td data-label="보내는 때:">페이지를 열 때마다</td><td data-label="보내는 정보:">IP 주소, 브라우저 정보(사용자 에이전트), 페이지 URL, 참조 페이지, 페이지 로드 시간. 쿠키는 쓰지 않습니다.</td><td data-label="목적:">페이지 조회 수 집계(개인을 식별·추적하지 않습니다)</td></tr>
    </tbody>
  </table>
</div>
<p>답, 점수, 기록은 어느 전송에도 포함되지 않습니다.</p>

<h2 id="cookies">4. 쿠키</h2>
<p>이 사이트는 접속 분석이나 광고를 위한 쿠키를 쓰지 않으며, 광고도 표시하지 않습니다.</p>

<h2 id="third-party">5. 제3자 제공</h2>
<p>개인을 식별할 수 있는 정보를 수집하지 않으며, 법령에 따른 경우를 제외하고 제3자에게 판매·제공하지 않습니다.</p>

<h2 id="contact">6. 문의</h2>
<p>이 방침에 대한 질문은 <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>로 메일을 보내거나 <a href="${ISSUES}" rel="noopener">GitHub Issues</a>에 올려 주세요. 운영자는 <a href="../about/">운영자 정보</a>를 참고하세요.</p>

<h2 id="changes">7. 개정</h2>
<p>서비스의 추가·삭제 등 사이트의 변경에 맞춰 이 방침을 개정할 수 있습니다. 개정된 방침은 이 페이지에 게시한 때부터 적용됩니다.</p>
<p>시행일: 2026년 12월 10일</p>
`,
  },
};
