// Operator information (site information page, linked from the footer)
const ISSUES = "https://github.com/ktkwmr/NoteFlash/issues";
const REPO = "https://github.com/ktkwmr/NoteFlash";
const BRAVURA = "https://github.com/steinbergmedia/bravura";

export default {
  slug: "about",
  schemaType: "AboutPage",
  modified: "2026-12-10",
  en: {
    title: "About This Site",
    heading: "About this site",
    nav: "About this site",
    description: "Operator information for Note Flash: who runs the site, how to contact us, disclaimer, and copyright.",
    body: () => `
<div class="table-wrap">
  <table class="text stack">
    <tbody>
      <tr><th scope="row">Site name</th><td>Note Flash</td></tr>
      <tr><th scope="row">URL</th><td><a href="/noteflash/">https://ktkwmr.com/noteflash/</a></td></tr>
      <tr><th scope="row">Operator</th><td>ktkwmr (individual developer)</td></tr>
      <tr><th scope="row">What we offer</th><td>A free web game for practicing note reading: a note or chord appears on the staff, and you press the piano keys before time runs out</td></tr>
      <tr><th scope="row">Contact</th><td><a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> / <a href="${ISSUES}" rel="noopener">GitHub Issues</a></td></tr>
    </tbody>
  </table>
</div>

<h2 id="contact">Contact</h2>
<p>For questions, bug reports, and suggestions, please email <a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a>, or open an issue on <a href="${ISSUES}" rel="noopener">GitHub Issues</a> (a GitHub account, free, is required).</p>
<p>Issues are public. Do not include personal information. For a problem, your browser, your device, and the mode and level you were playing help.</p>

<h2 id="disclaimer">Disclaimer</h2>
<ul>
  <li>We do not guarantee that the app or the information on this site is correct or complete.</li>
  <li>We are not responsible for any loss or damage resulting from the use of this site.</li>
  <li>Links to other websites are provided for convenience. We are not responsible for their content.</li>
  <li>The content of this site may be changed or removed, and the service may be stopped, without notice.</li>
</ul>

<h2 id="copyright">Copyright</h2>
<ul>
  <li>The app's source code is published under the <a href="${REPO}/blob/main/LICENSE" rel="noopener">MIT License</a> on <a href="${REPO}" rel="noopener">GitHub</a>.</li>
  <li>The clefs, note heads, and accidentals are drawn with outlines from the <a href="${BRAVURA}" rel="noopener">Bravura</a> music font by Steinberg Media Technologies, licensed under the SIL Open Font License 1.1. The full list is under Settings → About in the app.</li>
  <li>The text and images on this site are © 2026 ktkwmr.</li>
</ul>

<h2 id="privacy">Privacy</h2>
<p>How this site handles information is described in the <a href="../privacy/">privacy policy</a>.</p>
`,
  },
  ja: {
    title: "運営者情報",
    heading: "運営者情報",
    nav: "運営者情報",
    description: "Note Flash の運営者情報。運営者、お問い合わせ先、免責事項、著作権について。",
    body: () => `
<div class="table-wrap">
  <table class="text stack">
    <tbody>
      <tr><th scope="row">サイト名</th><td>Note Flash</td></tr>
      <tr><th scope="row">URL</th><td><a href="/noteflash/ja/">https://ktkwmr.com/noteflash/ja/</a></td></tr>
      <tr><th scope="row">運営者</th><td>ktkwmr（個人開発者）</td></tr>
      <tr><th scope="row">提供内容</th><td>五線譜に出た音符・和音を、時間内にピアノの鍵盤で答える無料の譜読み練習ゲーム</td></tr>
      <tr><th scope="row">お問い合わせ</th><td><a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> ／ <a href="${ISSUES}" rel="noopener">GitHub Issues</a></td></tr>
    </tbody>
  </table>
</div>

<h2 id="contact">お問い合わせ</h2>
<p>ご質問・不具合の報告・ご要望は、<a href="mailto:ktkwmrdev@gmail.com">ktkwmrdev@gmail.com</a> へのメール、または <a href="${ISSUES}" rel="noopener">GitHub Issues</a>（GitHub のアカウント（無料）が必要です）でお送りください。</p>
<p>Issues は公開されます。個人情報は書かないでください。不具合のときは、ブラウザ・端末と、遊んでいたモード・レベルを書いていただけると助かります。</p>

<h2 id="disclaimer">免責事項</h2>
<ul>
  <li>アプリや本サイトの情報の正確さ・完全さは保証しません。</li>
  <li>本サイトの利用によって生じた損害について、運営者は責任を負いません。</li>
  <li>ほかのサイトへのリンクは便宜のためのもので、リンク先の内容に責任は負いません。</li>
  <li>本サイトの内容は、予告なく変更・削除したり、提供を終了したりすることがあります。</li>
</ul>

<h2 id="copyright">著作権</h2>
<ul>
  <li>アプリのソースコードは <a href="${REPO}/blob/main/LICENSE" rel="noopener">MIT ライセンス</a>で <a href="${REPO}" rel="noopener">GitHub</a> に公開しています。</li>
  <li>音部記号・符頭・臨時記号は、Steinberg Media Technologies の楽譜フォント <a href="${BRAVURA}" rel="noopener">Bravura</a>（SIL Open Font License 1.1）の字形で描いています。一覧はアプリの「設定 → このアプリについて」にあります。</li>
  <li>本サイトの文章・画像の著作権は ktkwmr に帰属します（© 2026 ktkwmr）。</li>
</ul>

<h2 id="privacy">プライバシー</h2>
<p>情報の取り扱いは<a href="../privacy/">プライバシーポリシー</a>をご覧ください。</p>
`,
  },
  ko: {
    title: "운영자 정보",
    heading: "운영자 정보",
    nav: "운영자 정보",
    description: "Note Flash의 운영자 정보. 운영자, 문의처, 면책 사항, 저작권에 대해.",
    body: () => `
<div class="table-wrap">
  <table class="text stack">
    <tbody>
      <tr><th scope="row">사이트 이름</th><td>Note Flash</td></tr>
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
