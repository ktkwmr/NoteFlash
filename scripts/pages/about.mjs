// Operator information (site information page, linked from the footer)
const ISSUES = "https://github.com/ktkwmr/NoteFlash/issues";
const REPO = "https://github.com/ktkwmr/NoteFlash";
const BRAVURA = "https://github.com/steinbergmedia/bravura";

export default {
  slug: "about",
  schemaType: "AboutPage",
  modified: "2026-12-10",
  langs: ["ko"], // English and Japanese: ktkwmr.com/about/ (one page for every app)
  elsewhere: { en: "/about/", ja: "/ja/about/" },
  ko: {
    title: "운영자 정보",
    heading: "운영자 정보",
    nav: "운영자 정보",
    description: "NoteFlash의 운영자 정보. 운영자, 문의처, 면책 사항, 저작권에 대해.",
    body: () => `
<div class="table-wrap">
  <table class="text stack">
    <tbody>
      <tr><th scope="row">사이트 이름</th><td>NoteFlash</td></tr>
      <tr><th scope="row">URL</th><td><a href="/noteflash/ko/">https://ktkwmr.com/noteflash/ko/</a></td></tr>
      <tr><th scope="row">운영자</th><td>ktkwmr (개인 개발자)</td></tr>
      <tr><th scope="row">제공 내용</th><td>오선에 나온 음표·화음을 제한 시간 안에 피아노 건반으로 답하는 무료 악보 읽기 연습 게임</td></tr>
      <tr><th scope="row">문의</th><td><a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> / <a href="${ISSUES}" rel="noopener">GitHub Issues</a></td></tr>
    </tbody>
  </table>
</div>

<h2 id="contact">문의</h2>
<p>질문, 오류 보고, 요청은 <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>로 메일을 보내거나 <a href="${ISSUES}" rel="noopener">GitHub Issues</a>(GitHub 계정(무료)이 필요합니다)에 올려 주세요.</p>
<p>Issues는 공개됩니다. 개인 정보는 쓰지 마세요. 오류일 때는 브라우저, 기기, 플레이하던 모드와 단계를 적어 주시면 도움이 됩니다.</p>

<h2 id="disclaimer">면책 사항</h2>
<ul>
  <li>앱과 이 사이트 정보의 정확성·완전성은 보장하지 않습니다.</li>
  <li>이 사이트의 이용으로 생긴 손해에 대해 운영자는 책임지지 않습니다.</li>
  <li>다른 사이트로의 링크는 편의를 위한 것이며, 링크된 사이트의 내용에 대해서는 책임지지 않습니다.</li>
  <li>이 사이트의 내용은 예고 없이 변경·삭제되거나 제공이 중단될 수 있습니다.</li>
</ul>

<h2 id="copyright">저작권</h2>
<ul>
  <li>앱의 소스 코드는 <a href="${REPO}/blob/main/LICENSE" rel="noopener">MIT 라이선스</a>로 <a href="${REPO}" rel="noopener">GitHub</a>에 공개되어 있습니다.</li>
  <li>음자리표·음표 머리·임시표는 Steinberg Media Technologies의 악보 글꼴 <a href="${BRAVURA}" rel="noopener">Bravura</a>(SIL Open Font License 1.1)의 글리프로 그립니다. 전체 목록은 앱의 '설정 → 이 앱에 대하여'에 있습니다.</li>
  <li>이 사이트의 글과 이미지의 저작권은 ktkwmr에 있습니다(© 2026 ktkwmr).</li>
</ul>

<h2 id="privacy">개인정보</h2>
<p>정보 처리 방법은 <a href="../privacy/">개인정보 처리방침</a>을 참고하세요.</p>
`,
  },
};
