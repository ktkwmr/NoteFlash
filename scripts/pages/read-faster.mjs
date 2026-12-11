// Practice article: how to read notes faster (landmark notes, steps and skips, chord shapes, short practice)
import { fig } from "./figures.mjs";
import { nameOf, toc, RANK_A, QUESTIONS } from "./common.mjs";

// Landmark notes on the grand staff
const landmarks = (lang, title) =>
  fig({
    clef: "grand",
    title,
    notes: [
      { at: "C3", staff: "bass", label: nameOf(lang, "C") + "3" },
      { at: "F3", staff: "bass", label: nameOf(lang, "F") + "3", hi: true },
      { at: "C4", staff: "bass", label: nameOf(lang, "C") + "4", hi: true },
      { at: "C4", staff: "treble", label: nameOf(lang, "C") + "4", hi: true },
      { at: "G4", staff: "treble", label: nameOf(lang, "G") + "4", hi: true },
      { at: "C5", staff: "treble", label: nameOf(lang, "C") + "5" },
    ],
  });
// Steps and skips from G4
const steps = (lang, title) =>
  fig({ clef: "treble", title, notes: ["G4", "A4", "B4", "C5", "D5"].map((at, i) => ({ at, label: nameOf(lang, at[0]), hi: i === 0 })) });
const skips = (lang, title) =>
  fig({ clef: "treble", title, notes: ["G4", "B4", "D5", "F5"].map((at, i) => ({ at, label: nameOf(lang, at[0]), hi: i === 0 })) });
// Root-position triads: all on lines or all in spaces
const triads = (lang, title) =>
  fig({
    clef: "treble",
    title,
    notes: [
      { at: "E4", col: 0, label: ["E", "G", "B"].map((l) => nameOf(lang, l)).join(" ") },
      { at: "G4", col: 0 }, { at: "B4", col: 0 },
      { at: "F4", col: 3, label: ["F", "A", "C"].map((l) => nameOf(lang, l)).join(" ") },
      { at: "A4", col: 3 }, { at: "C5", col: 3 },
    ],
  });

export default {
  slug: "read-faster",
  modified: "2026-12-11",
  en: {
    title: "How to Read Notes Faster: Landmark Notes, Steps and Skips, Short Practice",
    heading: "How to read notes faster",
    nav: "Reading notes faster",
    description: "Practical ways to read notes on the staff faster: learn a few landmark notes, read steps and skips from them, recognise chord shapes, and practise a few minutes a day with a timer.",
    body: () => `
<p class="lead">Slow note reading usually comes from counting: starting at a C or a mnemonic and walking up line by line. Speed comes from knowing a few notes at a glance and reading the rest by their distance from them.</p>
${toc("On this page", [["landmarks", "Learn a few landmark notes"], ["steps", "Read steps and skips"], ["chords", "See chords as shapes"], ["practice", "Practise short and often"], ["weak", "Work on your weak notes"]])}

<h2 id="landmarks">1. Learn a few landmark notes</h2>
<p>Pick a handful of notes and learn them so well that you do not think about them. The clefs give you two for free: the <b>treble clef</b> (G clef) curls around the line of <b>G4</b>, and the two dots of the <b>bass clef</b> (F clef) sit on either side of the line of <b>F3</b>. Add <b>middle C</b> (C4), which sits on one ledger line between the two staves, and the Cs an octave away: C5 in the third space of the treble staff and C3 in the second space of the bass staff.</p>
${landmarks("en", "Landmark notes on the grand staff: C3, F3 (the bass clef line), middle C (C4) seen from both staves, G4 (the treble clef line), and C5.")}
<p>Middle C is written in two places: on a ledger line below the treble staff and on a ledger line above the bass staff. Both are the same key on the piano. (This guide numbers octaves so that middle C is C4, as most music theory books do; some instrument and software makers call it C3.)</p>

<h2 id="steps">2. Read steps and skips</h2>
<p>From a landmark, the next note up is one letter up, and on the staff it moves from a line to the next space (or a space to the next line). That is a <b>step</b>. A note two letters up moves from a line to the next line (or a space to the next space): a <b>skip</b>.</p>
${steps("en", "Steps from G4: G A B C D. Each note moves from a line to a space or from a space to a line.")}
${skips("en", "Skips from G4: G B D F. Each note jumps from a line to the next line.")}
<p>So you rarely need to count far. A note one line above G is B, two lines above is D. A note in the space just under middle C’s ledger line is B3. Reading from the nearest landmark is faster and less error-prone than reciting a mnemonic from the bottom of the staff every time.</p>

<h2 id="chords">3. See chords as shapes</h2>
<p>In the 2-note and 3-note modes, do not read every note from scratch. Read the <b>bottom note</b>, then the distance to the next one. A triad in root position (three notes stacked in thirds) is easy to spot: its notes are <b>all on lines</b> or <b>all in spaces</b>, like a snowman.</p>
${triads("en", "Two stacked-thirds shapes: E G B, all on lines, and F A C, all in spaces.")}
<p>Once you know the bottom note is E and the shape is “three lines in a row”, the chord is E G B without reading the other two. In an inverted chord one of the gaps is a fourth: from a line to a space (or a space to a line), wider than a skip.</p>

<h2 id="practice">4. Practise short and often</h2>
<ul>
  <li><b>A few minutes a day</b> works better than an hour once a week. One NoteFlash stage takes about a minute; two or three stages a day are enough to make steady progress.</li>
  <li><b>Accuracy first, then speed.</b> Stay on a level until you clear it with rank A (${RANK_A} of ${QUESTIONS}) comfortably, then try for S, which also needs speed.</li>
  <li><b>Take away the helps gradually.</b> Key labels and the colour hint are useful at first. Once you know where the keys are, set the key labels to “none” and turn the colour hint off, so you read the staff and not the labels.</li>
  <li><b>Say the name as you press.</b> Saying or thinking the note name links the picture on the staff, the name, and the key.</li>
  <li><b>Read real music too.</b> Read through easy pieces slowly, naming notes as you go. The game trains recognition; real music trains reading in context.</li>
</ul>

<h2 id="weak">5. Work on your weak notes</h2>
<p>Most people have a few notes they always hesitate on, often the ones on ledger lines or in the bass clef. NoteFlash records every answer: the <b>Records</b> screen shows which notes you miss (blue) and which ones are slow (orange), and <b>Practice weak notes</b> asks those notes more often. See <a href="../guide/#weak">How to play</a> for details, and <a href="../bass-clef/">the bass clef and ledger lines</a> if those are your weak spots.</p>
`,
  },
  ja: {
    title: "譜読みを速くするコツ：目印の音・順次進行と跳躍・短い練習",
    heading: "譜読みを速くするコツ",
    nav: "譜読みを速くするコツ",
    description: "五線譜の音符を速く読むための練習のコツ。いくつかの目印の音を覚え、そこからの距離で読み、和音は形で見分け、毎日数分、時間を決めて練習します。",
    body: () => `
<p class="lead">譜読みが遅い原因の多くは「数えること」です。毎回ドや語呂合わせから始めて、線を 1 本ずつたどっていると時間がかかります。速く読むには、いくつかの音を一目でわかるようにして、ほかの音はそこからの距離で読みます。</p>
${toc("このページの内容", [["landmarks", "目印の音を覚える"], ["steps", "となり・1 つとばしで読む"], ["chords", "和音は形で見る"], ["practice", "短く、毎日練習する"], ["weak", "苦手な音を練習する"]])}

<h2 id="landmarks">1. 目印の音を覚える</h2>
<p>まず、考えなくてもわかる音をいくつか作ります。音部記号が 2 つ教えてくれます。<b>ト音記号</b>（G 音記号）は <b>ソ（G4）</b>の線を中心に巻いていて、<b>ヘ音記号</b>（F 音記号）の 2 つの点は <b>ファ（F3）</b>の線をはさんでいます。これに、2 つの譜表の間の加線 1 本の<b>真ん中のド</b>（C4）と、そこから 1 オクターブ上下のド（ト音記号の第 3 間の C5、ヘ音記号の第 2 間の C3）を加えます。</p>
${landmarks("ja", "大譜表の目印の音：ド（C3）、ファ（F3、ヘ音記号の線）、両方の譜表から見た真ん中のド（C4）、ソ（G4、ト音記号の線）、ド（C5）。")}
<p>真ん中のドは 2 か所に書かれます。ト音記号の下の加線と、ヘ音記号の上の加線です。どちらもピアノでは同じ鍵盤です（このページでは、多くの音楽理論の本と同じく真ん中のドを C4 とします。楽器やソフトのメーカーによっては C3 と呼びます）。</p>

<h2 id="steps">2. となり・1 つとばしで読む</h2>
<p>目印の音から 1 つ上の音は、音名も 1 つ上で、五線では線から次の間へ（間から次の線へ）移ります（<b>順次進行</b>）。2 つ上の音は、線から次の線へ（間から次の間へ）とびます（<b>3 度の跳躍</b>）。</p>
${steps("ja", "ソ（G4）から順に：ソ・ラ・シ・ド・レ。線と間を交互に進みます。")}
${skips("ja", "ソ（G4）から 1 つとばしで：ソ・シ・レ・ファ。線から次の線へとびます。")}
<p>遠くまで数える必要はほとんどありません。ソの線の 1 本上の線はシ、2 本上はレです。真ん中のドの加線のすぐ下の音はシ（B3）です。毎回五線のいちばん下から語呂合わせで数えるより、近くの目印から読むほうが速く、まちがいも減ります。</p>

<h2 id="chords">3. 和音は形で見る</h2>
<p>2音・3音のモードでは、すべての音を一から読まないようにします。<b>いちばん下の音</b>を読み、次の音までの距離を見ます。3 度ずつ積んだ基本形の三和音は見分けやすく、<b>3 つとも線の上</b>か、<b>3 つとも間</b>にあります（雪だるまのような形）。</p>
${triads("ja", "3 度ずつ積んだ形：ミ・ソ・シ（3 つとも線）と、ファ・ラ・ド（3 つとも間）。")}
<p>いちばん下がミで「線が 3 本続く形」とわかれば、ほかの 2 つを読まなくてもミ・ソ・シです。転回形では、すき間の 1 つが 4 度（線から間へ、または間から線へのとび。1 つとばしより広い）になります。</p>

<h2 id="practice">4. 短く、毎日練習する</h2>
<ul>
  <li><b>毎日数分</b>のほうが、週に 1 回 1 時間よりも身につきます。NoteFlash の 1 ステージは 1 分ほどなので、1 日 2〜3 ステージでも十分に進みます。</li>
  <li><b>まず正確に、それから速く。</b>ランク A（${QUESTIONS} 問中 ${RANK_A} 問以上）で安定してクリアできるまで同じレベルを続け、そのあと速さも必要な S を目指します。</li>
  <li><b>助けは少しずつ外す。</b>鍵盤のラベルと色分けのヒントは、最初は役に立ちます。鍵盤の位置を覚えたら、ラベルを「なし」にし、色分けも切って、ラベルではなく五線譜を読むようにします。</li>
  <li><b>押しながら音名を言う。</b>音名を声に出す（心の中で言う）と、五線の形・音名・鍵盤が結び付きます。</li>
  <li><b>本物の楽譜も読む。</b>やさしい曲の楽譜を、音名を言いながらゆっくり読みます。ゲームは一目で見分ける力を、実際の楽譜は流れの中で読む力を育てます。</li>
</ul>

<h2 id="weak">5. 苦手な音を練習する</h2>
<p>多くの人には、いつも迷う音がいくつかあります。加線の音やヘ音記号の音が多いようです。NoteFlash はすべての答えを記録します。<b>記録</b>の画面で、まちがえる音（青）と遅い音（橙）がわかり、<b>苦手な音を練習</b>でその音を多めに練習できます。詳しくは<a href="../guide/#weak">遊び方</a>を、加線やヘ音記号が苦手なら<a href="../bass-clef/">ヘ音記号と加線の音の覚え方</a>をご覧ください。</p>
`,
  },
  ko: {
    title: "악보를 빨리 읽는 요령: 기준음·순차와 도약·짧은 연습",
    heading: "악보를 빨리 읽는 요령",
    nav: "악보를 빨리 읽는 요령",
    description: "오선의 음표를 빨리 읽기 위한 연습 요령. 몇 개의 기준음을 외우고, 거기서부터의 거리로 읽고, 화음은 모양으로 알아보고, 매일 몇 분씩 시간을 정해 연습합니다.",
    body: () => `
<p class="lead">악보 읽기가 느린 원인은 대개 '세는 것'입니다. 매번 도나 외우는 문장에서 시작해 줄을 하나씩 따라가면 시간이 걸립니다. 빨리 읽으려면 몇 개의 음을 한눈에 알아보게 하고, 나머지는 거기서부터의 거리로 읽습니다.</p>
${toc("이 페이지의 내용", [["landmarks", "기준음 외우기"], ["steps", "이웃·한 칸 건너뛰기로 읽기"], ["chords", "화음은 모양으로 보기"], ["practice", "짧게, 매일 연습하기"], ["weak", "약한 음 연습하기"]])}

<h2 id="landmarks">1. 기준음 외우기</h2>
<p>먼저 생각하지 않아도 아는 음을 몇 개 만듭니다. 음자리표가 두 개를 알려 줍니다. <b>높은음자리표</b>(G음자리표)는 <b>솔(G4)</b> 줄을 중심으로 감겨 있고, <b>낮은음자리표</b>(F음자리표)의 두 점은 <b>파(F3)</b> 줄을 사이에 두고 있습니다. 여기에 두 보표 사이의 덧줄 하나에 있는 <b>가운데 도</b>(C4)와, 그 한 옥타브 위아래의 도(높은음자리표 셋째 칸의 C5, 낮은음자리표 둘째 칸의 C3)를 더합니다.</p>
${landmarks("ko", "큰보표의 기준음: 도(C3), 파(F3, 낮은음자리표의 줄), 두 보표에서 본 가운데 도(C4), 솔(G4, 높은음자리표의 줄), 도(C5).")}
<p>가운데 도는 두 곳에 적힙니다. 높은음자리표 아래 덧줄과 낮은음자리표 위 덧줄입니다. 피아노에서는 둘 다 같은 건반입니다(이 페이지에서는 대부분의 음악 이론 책처럼 가운데 도를 C4라고 합니다. 악기나 소프트웨어 제조사에 따라 C3이라고 부르기도 합니다).</p>

<h2 id="steps">2. 이웃·한 칸 건너뛰기로 읽기</h2>
<p>기준음에서 하나 위의 음은 음이름도 하나 위이고, 오선에서는 줄에서 다음 칸으로(칸에서 다음 줄로) 옮겨 갑니다(<b>순차 진행</b>). 둘 위의 음은 줄에서 다음 줄로(칸에서 다음 칸으로) 건너뜁니다(<b>3도 도약</b>).</p>
${steps("ko", "솔(G4)부터 차례로: 솔·라·시·도·레. 줄과 칸을 번갈아 갑니다.")}
${skips("ko", "솔(G4)부터 한 칸씩 건너뛰어: 솔·시·레·파. 줄에서 다음 줄로 건너뜁니다.")}
<p>멀리까지 셀 필요는 거의 없습니다. 솔 줄의 한 줄 위는 시, 두 줄 위는 레입니다. 가운데 도 덧줄 바로 아래 음은 시(B3)입니다. 매번 오선 맨 아래부터 외운 문장으로 세는 것보다 가까운 기준음에서 읽는 편이 빠르고 실수도 줄어듭니다.</p>

<h2 id="chords">3. 화음은 모양으로 보기</h2>
<p>2음·3음 모드에서는 모든 음을 처음부터 읽지 않도록 합니다. <b>맨 아래 음</b>을 읽고 다음 음까지의 거리를 봅니다. 3도씩 쌓은 기본형 3화음은 알아보기 쉬워서, <b>세 음 모두 줄 위</b>에 있거나 <b>세 음 모두 칸</b>에 있습니다(눈사람 같은 모양).</p>
${triads("ko", "3도씩 쌓은 모양: 미·솔·시(세 음 모두 줄)와 파·라·도(세 음 모두 칸).")}
<p>맨 아래가 미이고 '줄이 세 개 이어진 모양'인 것을 알면, 나머지 두 음을 읽지 않아도 미·솔·시입니다. 자리바꿈 화음에서는 간격 하나가 4도(줄에서 칸으로, 또는 칸에서 줄로 건너뜀. 한 칸 건너뛰기보다 넓음)가 됩니다.</p>

<h2 id="practice">4. 짧게, 매일 연습하기</h2>
<ul>
  <li><b>매일 몇 분</b>이 일주일에 한 번 한 시간보다 잘 익혀집니다. NoteFlash의 한 스테이지는 1분 정도이므로 하루 2~3스테이지로도 충분히 늘어납니다.</li>
  <li><b>먼저 정확하게, 그다음 빠르게.</b> 랭크 A(${QUESTIONS}문제 중 ${RANK_A}문제 이상)로 안정적으로 클리어할 때까지 같은 레벨을 계속하고, 그다음 빠르기도 필요한 S를 노립니다.</li>
  <li><b>도움은 조금씩 뺍니다.</b> 건반 표시와 색깔 힌트는 처음에는 도움이 됩니다. 건반 위치를 익히면 표시를 '없음'으로 하고 색깔 힌트도 꺼서, 표시가 아닌 오선을 읽도록 합니다.</li>
  <li><b>누르면서 음이름을 말합니다.</b> 음이름을 소리 내어(또는 속으로) 말하면 오선의 모양·음이름·건반이 이어집니다.</li>
  <li><b>실제 악보도 읽습니다.</b> 쉬운 곡의 악보를 음이름을 말하며 천천히 읽습니다. 게임은 한눈에 알아보는 힘을, 실제 악보는 흐름 속에서 읽는 힘을 기릅니다.</li>
</ul>

<h2 id="weak">5. 약한 음 연습하기</h2>
<p>많은 사람에게는 늘 망설이는 음이 몇 개 있습니다. 덧줄의 음이나 낮은음자리표의 음이 많습니다. NoteFlash는 모든 답을 기록합니다. <b>기록</b> 화면에서 틀리는 음(파랑)과 느린 음(주황)을 알 수 있고, <b>약한 음 연습하기</b>로 그 음을 더 많이 연습할 수 있습니다. 자세한 내용은 <a href="../guide/#weak">하는 법</a>을, 덧줄이나 낮은음자리표가 약하다면 <a href="../bass-clef/">낮은음자리표와 덧줄의 음 외우는 법</a>을 보세요.</p>
`,
  },
};
