// Knowledge article: reading key signatures quickly (order of sharps and flats, which notes change, key names)
import { fig } from "./figures.mjs";
import { nameOf, toc, LEVELS, LEVEL_IDS } from "./common.mjs";
import { wideTable } from "./layout.mjs";

const SHARPS = "FCGDAEB".split(""), FLATS = "BEADGCF".split("");
const SIGN = { 1: "♯", "-1": "♭" };
const nm = (lang, letter, alter = 0) => nameOf(lang, letter) + (alter ? SIGN[alter] : "");
// Major and minor key of a key signature, computed from the circle of fifths
const LETTERS = "CDEFGAB";
function keyOf(fifths, minor) {
  // start: C major / A minor; each sharp moves a fifth up (+4 letters), each flat a fifth down
  let letter = minor ? 5 : 0, alter = 0;
  const pcs = [0, 2, 4, 5, 7, 9, 11];
  let pc = minor ? 9 : 0;
  for (let i = 0; i < Math.abs(fifths); i++) {
    letter = (letter + (fifths > 0 ? 4 : 3)) % 7;
    pc = (pc + (fifths > 0 ? 7 : 5)) % 12;
  }
  alter = ((pc - pcs[letter] + 18) % 12) - 6;
  return [LETTERS[letter], alter];
}
// Key names; ja/ko put 嬰・変 / 올림・내림 before the letter name
const keyName = (lang, l, a, minor) =>
  lang === "en" ? `${l}${a ? SIGN[a] : ""} ${minor ? "minor" : "major"}`
  : lang === "ja" ? `${a === 1 ? "嬰" : a === -1 ? "変" : ""}${["ハ", "ニ", "ホ", "ヘ", "ト", "イ", "ロ"][LETTERS.indexOf(l)]}${minor ? "短調" : "長調"}`
  : `${a === 1 ? "올림" : a === -1 ? "내림" : ""}${["다", "라", "마", "바", "사", "가", "나"][LETTERS.indexOf(l)]}${minor ? "단조" : "장조"}`;

const HEAD = {
  en: ["Key signature", "Notes it changes", "Major key", "Minor key"],
  ja: ["調号", "変わる音", "長調", "短調"],
  ko: ["조표", "바뀌는 음", "장조", "단조"],
};
const COUNT = { en: (n, s) => `${n} ${s}`, ja: (n, s) => `${s} ${n}個`, ko: (n, s) => `${s} ${n}개` };
const NONE = { en: "none", ja: "なし", ko: "없음" };
const MAX = 7;
const keyTable = (lang) => {
  const rows = [];
  for (const dir of [1, -1]) {
    for (let n = 1; n <= MAX; n++) {
      const f = n * dir, order = dir > 0 ? SHARPS : FLATS;
      const changed = order.slice(0, n).map((l) => nm(lang, l, dir)).join(" ");
      rows.push(`      <tr><th scope="row">${COUNT[lang](n, SIGN[dir])}</th><td>${changed}</td><td>${keyName(lang, ...keyOf(f, false), false)}</td><td>${keyName(lang, ...keyOf(f, true), true)}</td></tr>`);
    }
  }
  rows.unshift(`      <tr><th scope="row">${NONE[lang]}</th><td>—</td><td>${keyName(lang, "C", 0, false)}</td><td>${keyName(lang, "A", 0, true)}</td></tr>`);
  return wideTable(lang, `  <table>
    <thead><tr>${HEAD[lang].map((h) => `<th scope="col">${h}</th>`).join("")}</tr></thead>
    <tbody>
${rows.join("\n")}
    </tbody>
  </table>`);
};

const sharpsFig = (lang, title) => fig({ clef: "treble", fifths: 7, title, notes: [] });
const flatsFig = (lang, title) => fig({ clef: "treble", fifths: -7, title, notes: [] });
// Three sharps: F, C, G sharpened in every octave; D stays natural
const threeSharps = (lang, title) =>
  fig({ clef: "treble", fifths: 3, title, notes: [
    { at: "F4", label: nm(lang, "F", 1), hi: true }, { at: "C5", label: nm(lang, "C", 1), hi: true }, { at: "G4", label: nm(lang, "G", 1), hi: true },
    { at: "D5", label: nm(lang, "D") }, { at: "F5", label: nm(lang, "F", 1), hi: true },
  ] });
const accidental = (lang, title) =>
  fig({ clef: "treble", fifths: -2, title, notes: [
    { at: "B4", label: nm(lang, "B", -1), hi: true }, { at: "B4", acc: "natural", label: nm(lang, "B") }, { at: "E4", label: nm(lang, "E", -1), hi: true }, { at: "F4", acc: "sharp", label: nm(lang, "F", 1) },
  ] });

const firstKeyLv = LEVEL_IDS.find((id) => LEVELS[id].keys.some((k) => k !== 0));
const maxKeys = Math.max(...LEVELS[LEVEL_IDS[LEVEL_IDS.length - 1]].keys.map(Math.abs));
const accLv = LEVEL_IDS.find((id) => LEVELS[id].accidental > 0);

export default {
  slug: "key-signatures",
  modified: "2026-12-11",
  en: {
    title: "How to Read Key Signatures Quickly: The Order of Sharps and Flats",
    heading: "Reading key signatures quickly",
    nav: "Reading key signatures",
    description: "How to read a key signature in a second: the order of sharps (F C G D A E B) and flats (B E A D G C F), which notes they change in every octave, the key names, and how accidentals differ.",
    body: () => `
<p class="lead">A key signature is the group of sharps or flats right after the clef. It tells you which notes are raised or lowered throughout the piece, so you do not have to see a ♯ or ♭ next to each of them. Reading it quickly comes down to one fact: the sharps and flats always appear in the same order.</p>
${toc("On this page", [["order", "The order of sharps and flats"], ["apply", "Which notes change"], ["table", "Key signatures and keys"], ["accidentals", "Key signature vs. accidentals"], ["practice", "Practising in NoteFlash"]])}

<h2 id="order">1. The order of sharps and flats</h2>
<p>Sharps are always added in the order <b>F C G D A E B</b>. Flats are the same letters backwards: <b>B E A D G C F</b>. So a key signature with three sharps is always F♯, C♯, and G♯; one with two flats is always B♭ and E♭. You only need to count them.</p>
${sharpsFig("en", "All seven sharps in order on the treble staff: F C G D A E B.")}
${flatsFig("en", "All seven flats in order on the treble staff: B E A D G C F.")}
<p>A common English sentence for the sharps is <b>Father Charles Goes Down And Ends Battle</b>, and backwards for the flats, <b>Battle Ends And Down Goes Charles’ Father</b>. The flats also start with the word <b>BEAD</b>.</p>

<h2 id="apply">2. Which notes change</h2>
<p>A sharp or flat in the key signature applies to <b>every note with that letter, in every octave</b>, not only to the line or space where it is written. With three sharps, every F is F♯, whether it is on the top line, in the bottom space, or on a ledger line.</p>
${threeSharps("en", "With three sharps (F♯ C♯ G♯), every F, C, and G is raised, in any octave; D stays as it is.")}
<p>A fast way to read a note under a key signature:</p>
<ol>
  <li>Before the first note, count the sharps or flats and say the letters: “three sharps: F, C, G”.</li>
  <li>Read the note on the staff as usual: “F”.</li>
  <li>If its letter is in the list, add the sharp or flat: “F♯”.</li>
</ol>

<h2 id="table">3. Key signatures and keys</h2>
<p>Each key signature belongs to one major key and one minor key. You do not need the key name to read the notes, but it helps you remember the signatures. For sharps, the major key is one half step above the last sharp (last sharp G♯ → A major). For flats, the major key is the second-to-last flat (B♭ E♭ A♭ → E♭ major); one flat is F major. The minor key with the same signature is three half steps below the major key.</p>
${keyTable("en")}
<p class="cap">Computed from the circle of fifths. NoteFlash uses up to ${maxKeys} sharps or flats.</p>

<h2 id="accidentals">4. Key signature vs. accidentals</h2>
<p>An <b>accidental</b> is a ♯, ♭, or ♮ written right before one note. In a piece of music it applies to that note and to later notes on the same line or space in the same bar, then the key signature takes over again. A <b>natural</b> (♮) cancels the key signature for that note.</p>
${accidental("en", "Two flats (B♭ E♭): a plain B is B♭; with a natural it is B; E is E♭; a sharp in front of F makes F♯ for that note.")}
<p>In NoteFlash each question is a single moment, so an accidental only affects the note it is written before.</p>

<h2 id="practice">5. Practising in NoteFlash</h2>
<p>Key signatures start at Level ${firstKeyLv} (one sharp or flat) and grow to ${maxKeys} by Level ${LEVEL_IDS[LEVEL_IDS.length - 1]}; accidentals appear from Level ${accLv}. On the piano, F♯ and G♭ are the same black key, so either answer is the same key. With the key labels set to movable Do, numbers, or sargam, the labels follow the key signature of each question. See <a href="../guide/#levels">the ten levels</a>.</p>
`,
  },
  ja: {
    title: "調号をすばやく読むコツ：♯・♭ の並ぶ順番",
    heading: "調号をすばやく読むコツ",
    nav: "調号をすばやく読む",
    description: "調号を一瞬で読むコツ。♯ はファ・ド・ソ・レ・ラ・ミ・シ、♭ はシ・ミ・ラ・レ・ソ・ド・ファの順。どのオクターブの音が変わるか、調の名前、臨時記号とのちがいを図と表で説明します。",
    body: () => `
<p class="lead">調号は、音部記号のすぐ後ろに並ぶ ♯ や ♭ のまとまりです。曲の中でどの音を半音上げ（下げ）るかを示すので、1 つ 1 つの音符に ♯・♭ を書かずにすみます。調号をすばやく読むコツは 1 つだけ。♯ と ♭ は、いつも同じ順番で並びます。</p>
${toc("このページの内容", [["order", "♯・♭ の並ぶ順番"], ["apply", "どの音が変わるか"], ["table", "調号と調"], ["accidentals", "調号と臨時記号のちがい"], ["practice", "NoteFlash での練習"]])}

<h2 id="order">1. ♯・♭ の並ぶ順番</h2>
<p>♯ はいつも <b>ファ・ド・ソ・レ・ラ・ミ・シ</b>（F C G D A E B）の順に増えます。♭ はその逆で、<b>シ・ミ・ラ・レ・ソ・ド・ファ</b>（B E A D G C F）です。だから ♯ が 3 つなら必ずファ♯・ド♯・ソ♯、♭ が 2 つなら必ずシ♭・ミ♭。数えるだけでわかります。</p>
${sharpsFig("ja", "ト音記号の ♯ 7 つ（順に）：ファ・ド・ソ・レ・ラ・ミ・シ。")}
${flatsFig("ja", "ト音記号の ♭ 7 つ（順に）：シ・ミ・ラ・レ・ソ・ド・ファ。")}
<p>「ファドソレラミシ」「シミラレソドファ」と、声に出して覚えましょう。片方を覚えれば、もう片方は逆から読むだけです。</p>

<h2 id="apply">2. どの音が変わるか</h2>
<p>調号の ♯・♭ は、書かれた線や間だけでなく、<b>その音名のすべての音（どのオクターブでも）</b>に付きます。♯ が 3 つなら、いちばん上の線のファも、下の間のファも、加線のファも、すべてファ♯です。</p>
${threeSharps("ja", "♯ 3 つ（ファ♯・ド♯・ソ♯）では、どのオクターブのファ・ド・ソも半音上がります。レはそのままです。")}
<p>調号のある音符を速く読む手順：</p>
<ol>
  <li>最初の音符の前に、♯・♭ の数を数えて音名を言います。「♯ 3 つ：ファ・ド・ソ」。</li>
  <li>音符をふつうに読みます。「ファ」。</li>
  <li>その音名がリストにあれば ♯・♭ を付けます。「ファ♯」。</li>
</ol>

<h2 id="table">3. 調号と調</h2>
<p>調号ごとに、長調と短調が 1 つずつ決まります。音を読むだけなら調の名前は要りませんが、調号を覚える手がかりになります。♯ の調号では、最後の ♯ の半音上が長調の主音です（最後がソ♯ → イ長調）。♭ の調号では、最後から 2 番目の ♭ が長調の主音です（シ♭・ミ♭・ラ♭ → 変ホ長調）。♭ 1 つはヘ長調です。同じ調号の短調は、長調の主音の短 3 度下（半音 3 つ下）です。</p>
${keyTable("ja")}
<p class="cap">五度圏から計算した表です。NoteFlash で出る調号は ♯・♭ ${maxKeys} 個までです。</p>

<h2 id="accidentals">4. 調号と臨時記号のちがい</h2>
<p><b>臨時記号</b>は、1 つの音符のすぐ前に書く ♯・♭・♮ です。曲の中では、その音と、同じ小節の中のあとの同じ高さ（同じ線か間）の音に効き、小節が変わると調号に戻ります。<b>ナチュラル</b>（♮）は、その音について調号を取り消します。</p>
${accidental("ja", "♭ 2 つ（シ♭・ミ♭）：ふつうのシはシ♭、♮ が付くとシ。ミはミ♭。ファの前に ♯ が付くと、その音はファ♯。")}
<p>NoteFlash では 1 問ごとに区切られるので、臨時記号はその前に書かれた音符だけに効きます。</p>

<h2 id="practice">5. NoteFlash での練習</h2>
<p>調号は Lv${firstKeyLv}（♯・♭ 1 個）から始まり、Lv${LEVEL_IDS[LEVEL_IDS.length - 1]} で ${maxKeys} 個まで増えます。臨時記号は Lv${accLv} からです。ピアノではファ♯とソ♭は同じ黒鍵なので、どちらの答えでも同じ鍵盤です。鍵盤のラベルを移動ド・数字譜・サルガムにすると、ラベルは問題ごとの調号に合わせて変わります。<a href="../guide/#levels">10 のレベル</a>もご覧ください。</p>
`,
  },
  ko: {
    title: "조표를 빨리 읽는 요령: ♯·♭이 붙는 순서",
    heading: "조표를 빨리 읽는 요령",
    nav: "조표 빨리 읽기",
    description: "조표를 한순간에 읽는 요령. ♯은 파·도·솔·레·라·미·시, ♭은 시·미·라·레·솔·도·파 순서. 어느 옥타브의 음이 바뀌는지, 조 이름, 임시표와의 차이를 그림과 표로 설명합니다.",
    body: () => `
<p class="lead">조표는 음자리표 바로 뒤에 놓인 ♯이나 ♭의 묶음입니다. 곡 전체에서 어떤 음을 반음 올리(내리)는지 알려 주므로 음표마다 ♯·♭을 쓰지 않아도 됩니다. 조표를 빨리 읽는 요령은 하나뿐입니다. ♯과 ♭은 언제나 같은 순서로 붙습니다.</p>
${toc("이 페이지의 내용", [["order", "♯·♭이 붙는 순서"], ["apply", "어떤 음이 바뀌는가"], ["table", "조표와 조"], ["accidentals", "조표와 임시표의 차이"], ["practice", "NoteFlash에서 연습하기"]])}

<h2 id="order">1. ♯·♭이 붙는 순서</h2>
<p>♯은 언제나 <b>파·도·솔·레·라·미·시</b>(F C G D A E B) 순서로 늘어납니다. ♭은 그 반대로 <b>시·미·라·레·솔·도·파</b>(B E A D G C F)입니다. 그래서 ♯이 3개면 반드시 파♯·도♯·솔♯, ♭이 2개면 반드시 시♭·미♭입니다. 세기만 하면 알 수 있습니다.</p>
${sharpsFig("ko", "높은음자리표의 ♯ 7개(순서대로): 파·도·솔·레·라·미·시.")}
${flatsFig("ko", "높은음자리표의 ♭ 7개(순서대로): 시·미·라·레·솔·도·파.")}
<p>'파도솔레라미시', '시미라레솔도파'를 소리 내어 외우세요. 한쪽을 외우면 다른 쪽은 거꾸로 읽기만 하면 됩니다.</p>

<h2 id="apply">2. 어떤 음이 바뀌는가</h2>
<p>조표의 ♯·♭은 적힌 줄이나 칸뿐 아니라 <b>그 음이름의 모든 음(어느 옥타브든)</b>에 붙습니다. ♯이 3개면 맨 위 줄의 파도, 아래 칸의 파도, 덧줄의 파도 모두 파♯입니다.</p>
${threeSharps("ko", "♯ 3개(파♯·도♯·솔♯)에서는 어느 옥타브의 파·도·솔도 반음 올라갑니다. 레는 그대로입니다.")}
<p>조표가 있는 음표를 빨리 읽는 순서:</p>
<ol>
  <li>첫 음표 전에 ♯·♭의 수를 세고 음이름을 말합니다. "♯ 3개: 파·도·솔".</li>
  <li>음표를 평소대로 읽습니다. "파".</li>
  <li>그 음이름이 목록에 있으면 ♯·♭을 붙입니다. "파♯".</li>
</ol>

<h2 id="table">3. 조표와 조</h2>
<p>조표마다 장조와 단조가 하나씩 정해집니다. 음을 읽기만 한다면 조 이름은 필요 없지만, 조표를 외우는 실마리가 됩니다. ♯ 조표에서는 마지막 ♯의 반음 위가 장조의 으뜸음입니다(마지막이 솔♯ → 가장조). ♭ 조표에서는 끝에서 두 번째 ♭이 장조의 으뜸음입니다(시♭·미♭·라♭ → 내림마장조). ♭ 1개는 바장조입니다. 같은 조표의 단조는 장조 으뜸음의 단3도 아래(반음 3개 아래)입니다.</p>
${keyTable("ko")}
<p class="cap">5도권에서 계산한 표입니다. NoteFlash에 나오는 조표는 ♯·♭ ${maxKeys}개까지입니다.</p>

<h2 id="accidentals">4. 조표와 임시표의 차이</h2>
<p><b>임시표</b>는 음표 하나의 바로 앞에 쓰는 ♯·♭·♮입니다. 곡 안에서는 그 음과 같은 마디 안의 뒤에 나오는 같은 높이(같은 줄이나 칸)의 음에 적용되고, 마디가 바뀌면 조표로 돌아갑니다. <b>제자리표</b>(♮)는 그 음에 대해 조표를 취소합니다.</p>
${accidental("ko", "♭ 2개(시♭·미♭): 그냥 시는 시♭, ♮이 붙으면 시. 미는 미♭. 파 앞에 ♯이 붙으면 그 음은 파♯.")}
<p>NoteFlash에서는 한 문제씩 나뉘므로 임시표는 그 앞에 적힌 음표에만 적용됩니다.</p>

<h2 id="practice">5. NoteFlash에서 연습하기</h2>
<p>조표는 Lv${firstKeyLv}(♯·♭ 1개)부터 시작해 Lv${LEVEL_IDS[LEVEL_IDS.length - 1]}에서 ${maxKeys}개까지 늘어납니다. 임시표는 Lv${accLv}부터입니다. 피아노에서는 파♯과 솔♭이 같은 검은건반이므로 어느 쪽이든 같은 건반입니다. 건반 표시를 이동도·숫자보·사르감으로 하면 표시가 문제마다 조표에 맞춰 바뀝니다. <a href="../guide/#levels">10단계 레벨</a>도 참고하세요.</p>
`,
  },
};
