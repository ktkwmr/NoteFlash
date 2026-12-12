// Knowledge article: reading the bass clef and ledger lines (the notes NoteFlash asks from Level 4 to 7)
import { fig } from "./figures.mjs";
import { nameOf, toc, LEVELS } from "./common.mjs";
import { wideTable } from "./layout.mjs";

const L = (lang, at, hi) => ({ at, label: nameOf(lang, at[0]) + at.slice(1), hi });
const bassLines = (lang, title) => fig({ clef: "bass", title, notes: ["G2", "B2", "D3", "F3", "A3"].map((at) => L(lang, at, at === "F3")) });
const bassSpaces = (lang, title) => fig({ clef: "bass", title, notes: ["A2", "C3", "E3", "G3"].map((at) => L(lang, at)) });
const middleC = (lang, title) =>
  fig({ clef: "grand", title, notes: [{ ...L(lang, "B3"), staff: "treble" }, { ...L(lang, "C4", true), staff: "treble" }, { ...L(lang, "D4"), staff: "treble" }, { ...L(lang, "B3"), staff: "bass" }, { ...L(lang, "C4", true), staff: "bass" }, { ...L(lang, "D4"), staff: "bass" }] });
const above = (lang, title) => fig({ clef: "treble", title, notes: ["F5", "G5", "A5", "B5", "C6"].map((at) => L(lang, at, at === "A5" || at === "C6")) });
const below = (lang, title) => fig({ clef: "treble", title, notes: ["E4", "D4", "C4", "B3", "A3"].map((at) => L(lang, at, at === "C4" || at === "A3")) });
const bassOut = (lang, title) => fig({ clef: "bass", title, notes: ["A3", "B3", "C4", "D4", "E4", "G2", "F2", "E2"].map((at) => L(lang, at, at === "C4" || at === "E4" || at === "E2")) });

// Lines and spaces of both staves, bottom to top: the bass name is two letters above the treble name
const LETTERS = "CDEFGAB";
const up2 = (l) => LETTERS[(LETTERS.indexOf(l) + 2) % 7];
const TREBLE = ["E", "F", "G", "A", "B", "C", "D", "E", "F"];
const POS = {
  en: ["1st line", "1st space", "2nd line", "2nd space", "3rd line", "3rd space", "4th line", "4th space", "5th line"],
  ja: ["第1線", "第1間", "第2線", "第2間", "第3線", "第3間", "第4線", "第4間", "第5線"],
  ko: ["첫째 줄", "첫째 칸", "둘째 줄", "둘째 칸", "셋째 줄", "셋째 칸", "넷째 줄", "넷째 칸", "다섯째 줄"],
};
const HEAD = { en: ["Position (from the bottom)", "Treble clef", "Bass clef"], ja: ["位置（下から）", "ト音記号", "ヘ音記号"], ko: ["위치(아래부터)", "높은음자리표", "낮은음자리표"] };
const compare = (lang) =>
  wideTable(lang, `  <table>
    <thead><tr>${HEAD[lang].map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
    <tbody>
${TREBLE.map((l, i) => `      <tr><th scope="row">${POS[lang][i]}</th><td>${nameOf(lang, l)}</td><td class="hit">${nameOf(lang, up2(l))}</td></tr>`).reverse().join("\n")}
    </tbody>
  </table>`);

const bassLv = Object.entries(LEVELS).find(([, v]) => v.staves.includes("bass") && v.staves.length === 1)[0];
const ledgerLv = Object.entries(LEVELS).find(([, v]) => v.range.treble && v.range.treble[0] < "C4" && v.range.treble[0][1] === "3")[0];
const bassLv2 = String(+bassLv + 1);
const bothLv = Object.entries(LEVELS).find(([, v]) => v.staves.length > 1)[0];

export default {
  slug: "bass-clef",
  modified: "2026-12-12",
  en: {
    title: "How to Read the Bass Clef and Ledger Lines (With Charts)",
    heading: "Reading the bass clef and ledger lines",
    nav: "Bass clef and ledger lines",
    description: "How to read the notes of the bass clef and the notes on ledger lines: the lines and spaces of the bass staff, the “two letters up” trick from the treble clef, middle C between the staves, and the ledger lines above and below.",
    body: () => `
<p class="lead">The treble clef is usually learned first, so the bass clef and the notes on ledger lines are where most readers slow down. Both follow the same rule as everything else on the staff: lines and spaces alternate, one letter at a time.</p>
${toc("On this page", [["bass", "The bass clef"], ["trick", "The “two letters up” trick"], ["middle", "Middle C between the staves"], ["ledger", "Ledger lines"], ["practice", "Practising in NoteFlash"]])}

<h2 id="bass">1. The bass clef</h2>
<p>The bass clef is also called the <b>F clef</b>: it starts on the fourth line from the bottom, and its two dots sit above and below that line. That line is <b>F3</b>, the F below middle C. From there, the lines of the bass staff are G B D F A from the bottom, and the spaces are A C E G.</p>
${bassLines("en", "The lines of the bass staff, bottom to top: G2, B2, D3, F3 (the line between the dots of the clef), A3.")}
${bassSpaces("en", "The spaces of the bass staff, bottom to top: A2, C3, E3, G3.")}
<p>English speakers often learn them with sentences: <b>Good Boys Do Fine Always</b> for the lines and <b>All Cows Eat Grass</b> for the spaces. A mnemonic helps you start; after that, read from the F line and from middle C, as in <a href="../read-faster/">reading notes faster</a>.</p>

<h2 id="trick">2. The “two letters up” trick</h2>
<p>If you already read the treble clef, compare the two staves position by position. A note in the bass clef is always <b>two letters above</b> the treble-clef note in the same place (ignoring the octave): the bottom line is E in treble and G in bass, the top line F in treble and A in bass.</p>
${compare("en")}
<p class="cap">The same position on both staves. The bass name (dark column) is two letters above the treble name.</p>
<p>Use the trick as a bridge, not a habit: translating every note costs time. Once the bass notes feel familiar, read them directly.</p>

<h2 id="middle">3. Middle C between the staves</h2>
<p>On the grand staff (the two staves of piano music joined by a brace), <b>middle C</b> (C4) sits on its own short line between them. Written for the right hand, it hangs one ledger line below the treble staff; written for the left hand, it sits one ledger line above the bass staff. It is the same key. The notes next to it, B3 and D4, can also be written on either staff.</p>
${middleC("en", "B3, C4, and D4 written on the treble staff (left) and on the bass staff (right). Middle C is one ledger line below the treble staff and one ledger line above the bass staff.")}

<h2 id="ledger">4. Ledger lines</h2>
<p>Ledger lines are short lines that extend the staff upward or downward for one note. Keep alternating line and space, one letter at a time, from the nearest line of the staff. Two ledger notes are worth learning as landmarks on each side:</p>
${above("en", "Above the treble staff: F5 (top line), G5, A5 on the first ledger line, B5, and C6 on the second ledger line.")}
${below("en", "Below the treble staff: E4 (bottom line), D4, C4 on the first ledger line, B3, and A3 on the second ledger line.")}
${bassOut("en", "Above the bass staff: A3 (top line), B3, C4 on the first ledger line, D4, E4 on the second. Below it: G2 (bottom line), F2, E2 on the first ledger line.")}
<ul>
  <li>Treble: <b>A5</b> on the first ledger line above, <b>C6</b> on the second; <b>C4</b> on the first ledger line below, <b>A3</b> on the second.</li>
  <li>Bass: <b>C4</b> on the first ledger line above, <b>E4</b> on the second; <b>E2</b> on the first ledger line below.</li>
</ul>
<p>Count the ledger lines, not the spaces between them, and check whether the note sits <i>on</i> the last line or <i>just beyond</i> it. A note above the first ledger line above the treble staff is B5; a note on it is A5.</p>

<h2 id="practice">5. Practising in NoteFlash</h2>
<p>The levels add these one at a time: Level ${ledgerLv} brings ledger lines on the treble staff, Levels ${bassLv} and ${bassLv2} the bass clef on its own (first only the notes around its F, then the whole staff), and Level ${bothLv} mixes both clefs with their ledger lines. The Records screen shows separate heat maps for the treble and the bass clef, so you can see which side needs work, and Practice weak notes asks those notes more often. See <a href="../guide/#levels">the ten levels</a>.</p>
`,
  },
  ja: {
    title: "ヘ音記号と加線の音の覚え方（図つき）",
    heading: "ヘ音記号と加線の音の覚え方",
    nav: "ヘ音記号と加線の音",
    description: "ヘ音記号の線と間の音、ト音記号から「2 つ上」で読むコツ、2 つの譜表の間の真ん中のド、五線の上下の加線の音を、図で説明します。",
    body: () => `
<p class="lead">ふつうはト音記号から覚えるので、ヘ音記号と加線の音で譜読みが遅くなる人が多いです。でも、どちらも五線のほかの部分と同じ決まりで並んでいます。線と間が交互に、音名が 1 つずつ進みます。</p>
${toc("このページの内容", [["bass", "ヘ音記号"], ["trick", "ト音記号から「2 つ上」で読む"], ["middle", "2 つの譜表の間の真ん中のド"], ["ledger", "加線の音"], ["practice", "NoteFlash での練習"]])}

<h2 id="bass">1. ヘ音記号</h2>
<p>ヘ音記号は <b>F 音記号</b>ともいい、下から 4 本目の線から書き始め、2 つの点がその線をはさみます。この線が<b>ファ（F3）</b>、真ん中のドのすぐ下のファです。ここから数えると、ヘ音記号の線は下からソ・シ・レ・ファ・ラ、間はラ・ド・ミ・ソです。</p>
${bassLines("ja", "ヘ音記号の線（下から）：ソ（G2）・シ（B2）・レ（D3）・ファ（F3、記号の 2 つの点の間の線）・ラ（A3）。")}
${bassSpaces("ja", "ヘ音記号の間（下から）：ラ（A2）・ド（C3）・ミ（E3）・ソ（G3）。")}
<p>「線はソシレファラ、間はラドミソ」と唱えて覚えるのが始めやすい方法です。覚えたら、<a href="../read-faster/">譜読みを速くするコツ</a>のように、ファの線や真ん中のドから読むようにします。</p>

<h2 id="trick">2. ト音記号から「2 つ上」で読む</h2>
<p>ト音記号が読めるなら、2 つの譜表を同じ位置どうしで比べてみましょう。ヘ音記号の音は、同じ位置のト音記号の音の<b>音名 2 つ上</b>です（オクターブは別）。いちばん下の線は、ト音記号ではミ、ヘ音記号ではソ。いちばん上の線は、ト音記号ではファ、ヘ音記号ではラです。</p>
${compare("ja")}
<p class="cap">2 つの譜表の同じ位置。ヘ音記号の音名（黒い列）は、ト音記号の音名の 2 つ上です。</p>
<p>この方法は橋渡しとして使い、くせにしないようにします。毎回置きかえると時間がかかるので、ヘ音記号の音に慣れたら、そのまま読むようにします。</p>

<h2 id="middle">3. 2 つの譜表の間の真ん中のド</h2>
<p>大譜表（ピアノの楽譜の、括弧でつないだ 2 段の譜表）では、<b>真ん中のド</b>（C4）は 2 つの譜表の間の短い線の上にあります。右手の音として書くとト音記号の下の加線 1 本、左手の音として書くとヘ音記号の上の加線 1 本です。同じ鍵盤です。となりのシ（B3）とレ（D4）も、どちらの譜表にも書けます。</p>
${middleC("ja", "ト音記号（左）とヘ音記号（右）に書いたシ（B3）・ド（C4）・レ（D4）。真ん中のドは、ト音記号の下の加線 1 本、ヘ音記号の上の加線 1 本です。")}

<h2 id="ledger">4. 加線の音</h2>
<p>加線は、1 つの音のために五線を上下にのばす短い線です。いちばん近い五線の線から、線と間を交互に、音名を 1 つずつ数えます。上下それぞれ 2 つずつ、目印として覚えておくと便利です。</p>
${above("ja", "ト音記号の上：ファ（F5、第 5 線）・ソ（G5）・ラ（A5、上の加線 1 本）・シ（B5）・ド（C6、上の加線 2 本）。")}
${below("ja", "ト音記号の下：ミ（E4、第 1 線）・レ（D4）・ド（C4、下の加線 1 本）・シ（B3）・ラ（A3、下の加線 2 本）。")}
${bassOut("ja", "ヘ音記号の上：ラ（A3、第 5 線）・シ（B3）・ド（C4、加線 1 本）・レ（D4）・ミ（E4、加線 2 本）。下：ソ（G2、第 1 線）・ファ（F2）・ミ（E2、加線 1 本）。")}
<ul>
  <li>ト音記号：上の加線 1 本は<b>ラ（A5）</b>、2 本は<b>ド（C6）</b>。下の加線 1 本は<b>ド（C4）</b>、2 本は<b>ラ（A3）</b>。</li>
  <li>ヘ音記号：上の加線 1 本は<b>ド（C4）</b>、2 本は<b>ミ（E4）</b>。下の加線 1 本は<b>ミ（E2）</b>。</li>
</ul>
<p>加線の間ではなく加線の本数を数え、音符がいちばん外の加線の<b>上に乗っている</b>のか、<b>その外側にある</b>のかを見ます。ト音記号の上の加線 1 本の外側（上）にある音はシ（B5）、線の上にある音はラ（A5）です。</p>

<h2 id="practice">5. NoteFlash での練習</h2>
<p>レベルが 1 つずつ加えていきます。Lv${ledgerLv} でト音記号の加線、Lv${bassLv}・Lv${bassLv2} でヘ音記号だけ（まず基準のファのまわり、次に五線全体）、Lv${bothLv} で両方の記号と加線が混ざります。記録の画面ではト音記号とヘ音記号の図が分かれているので、どちらが苦手かがわかり、「苦手な音を練習」でその音を多めに練習できます。<a href="../guide/#levels">10 のレベル</a>もご覧ください。</p>
`,
  },
  ko: {
    title: "낮은음자리표와 덧줄의 음 읽는 법(그림 포함)",
    heading: "낮은음자리표와 덧줄의 음 읽는 법",
    nav: "낮은음자리표와 덧줄의 음",
    description: "낮은음자리표의 줄과 칸의 음, 높은음자리표에서 '두 개 위'로 읽는 요령, 두 보표 사이의 가운데 도, 오선 위아래 덧줄의 음을 그림으로 설명합니다.",
    body: () => `
<p class="lead">보통 높은음자리표부터 배우기 때문에 낮은음자리표와 덧줄의 음에서 읽는 속도가 떨어지는 사람이 많습니다. 하지만 둘 다 오선의 다른 부분과 같은 규칙으로 놓여 있습니다. 줄과 칸이 번갈아, 음이름이 하나씩 나아갑니다.</p>
${toc("이 페이지의 내용", [["bass", "낮은음자리표"], ["trick", "높은음자리표에서 '두 개 위'로 읽기"], ["middle", "두 보표 사이의 가운데 도"], ["ledger", "덧줄의 음"], ["practice", "NoteFlash에서 연습하기"]])}

<h2 id="bass">1. 낮은음자리표</h2>
<p>낮은음자리표는 <b>F음자리표</b>라고도 하며, 아래에서 넷째 줄에서 쓰기 시작하고 두 점이 그 줄을 사이에 둡니다. 이 줄이 <b>파(F3)</b>, 가운데 도 바로 아래의 파입니다. 여기서 세면 낮은음자리표의 줄은 아래부터 솔·시·레·파·라, 칸은 라·도·미·솔입니다.</p>
${bassLines("ko", "낮은음자리표의 줄(아래부터): 솔(G2)·시(B2)·레(D3)·파(F3, 자리표의 두 점 사이 줄)·라(A3).")}
${bassSpaces("ko", "낮은음자리표의 칸(아래부터): 라(A2)·도(C3)·미(E3)·솔(G3).")}
<p>'줄은 솔시레파라, 칸은 라도미솔'이라고 외우는 것이 시작하기 쉬운 방법입니다. 외운 뒤에는 <a href="../read-faster/">악보를 빨리 읽는 요령</a>처럼 파 줄이나 가운데 도에서부터 읽도록 합니다.</p>

<h2 id="trick">2. 높은음자리표에서 '두 개 위'로 읽기</h2>
<p>높은음자리표를 읽을 수 있다면 두 보표를 같은 위치끼리 비교해 보세요. 낮은음자리표의 음은 같은 위치의 높은음자리표 음보다 <b>음이름이 두 개 위</b>입니다(옥타브는 별개). 맨 아래 줄은 높은음자리표에서 미, 낮은음자리표에서 솔. 맨 위 줄은 높은음자리표에서 파, 낮은음자리표에서 라입니다.</p>
${compare("ko")}
<p class="cap">두 보표의 같은 위치. 낮은음자리표의 음이름(검은 열)은 높은음자리표 음이름의 두 개 위입니다.</p>
<p>이 방법은 다리로만 쓰고 습관으로 만들지 마세요. 매번 바꿔 읽으면 시간이 걸리므로, 낮은음자리표의 음에 익숙해지면 바로 읽도록 합니다.</p>

<h2 id="middle">3. 두 보표 사이의 가운데 도</h2>
<p>큰보표(피아노 악보의, 괄호로 이은 두 단의 보표)에서 <b>가운데 도</b>(C4)는 두 보표 사이의 짧은 줄 위에 있습니다. 오른손 음으로 쓰면 높은음자리표 아래 덧줄 하나, 왼손 음으로 쓰면 낮은음자리표 위 덧줄 하나입니다. 같은 건반입니다. 이웃한 시(B3)와 레(D4)도 어느 보표에나 쓸 수 있습니다.</p>
${middleC("ko", "높은음자리표(왼쪽)와 낮은음자리표(오른쪽)에 쓴 시(B3)·도(C4)·레(D4). 가운데 도는 높은음자리표 아래 덧줄 하나, 낮은음자리표 위 덧줄 하나입니다.")}

<h2 id="ledger">4. 덧줄의 음</h2>
<p>덧줄은 음 하나를 위해 오선을 위아래로 늘리는 짧은 줄입니다. 가장 가까운 오선의 줄에서부터 줄과 칸을 번갈아 음이름을 하나씩 셉니다. 위아래로 두 개씩 기준음으로 외워 두면 편합니다.</p>
${above("ko", "높은음자리표 위: 파(F5, 다섯째 줄)·솔(G5)·라(A5, 위 덧줄 하나)·시(B5)·도(C6, 위 덧줄 둘).")}
${below("ko", "높은음자리표 아래: 미(E4, 첫째 줄)·레(D4)·도(C4, 아래 덧줄 하나)·시(B3)·라(A3, 아래 덧줄 둘).")}
${bassOut("ko", "낮은음자리표 위: 라(A3, 다섯째 줄)·시(B3)·도(C4, 덧줄 하나)·레(D4)·미(E4, 덧줄 둘). 아래: 솔(G2, 첫째 줄)·파(F2)·미(E2, 덧줄 하나).")}
<ul>
  <li>높은음자리표: 위 덧줄 하나는 <b>라(A5)</b>, 둘은 <b>도(C6)</b>. 아래 덧줄 하나는 <b>도(C4)</b>, 둘은 <b>라(A3)</b>.</li>
  <li>낮은음자리표: 위 덧줄 하나는 <b>도(C4)</b>, 둘은 <b>미(E4)</b>. 아래 덧줄 하나는 <b>미(E2)</b>.</li>
</ul>
<p>덧줄 사이의 칸이 아니라 덧줄의 개수를 세고, 음표가 가장 바깥 덧줄 <b>위에 걸쳐 있는지</b>, <b>그 바깥에 있는지</b>를 봅니다. 높은음자리표 위 덧줄 하나의 바깥(위)에 있는 음은 시(B5), 줄 위에 있는 음은 라(A5)입니다.</p>

<h2 id="practice">5. NoteFlash에서 연습하기</h2>
<p>레벨이 하나씩 더해 갑니다. Lv${ledgerLv}에서 높은음자리표의 덧줄, Lv${bassLv}·Lv${bassLv2}에서 낮은음자리표만(먼저 기준인 파 주변, 다음으로 오선 전체), Lv${bothLv}에서 두 자리표와 덧줄이 섞입니다. 기록 화면에서는 높은음자리표와 낮은음자리표의 그림이 나뉘어 있어 어느 쪽이 약한지 알 수 있고, '약한 음 연습하기'로 그 음을 더 많이 연습할 수 있습니다. <a href="../guide/#levels">10단계 레벨</a>도 참고하세요.</p>
`,
  },
};
