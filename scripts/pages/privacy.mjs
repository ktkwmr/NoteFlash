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
  langs: ["ko"], // English and Japanese: ktkwmr.com/privacy/ (one page for every app)
  elsewhere: { en: "/privacy/#noteflash", ja: "/ja/privacy/#noteflash" },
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
  <li><b>기록:</b> 스테이지별 최고 점수·등급, 음마다 틀리거나 늦은 횟수('약한 음 연습하기'에 씁니다).</li>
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
