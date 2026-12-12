// How to play (with screenshots from scripts/render-guide-images.mjs)
import { shot, levelTable, toc, TIME_LIMIT, BASE_POINTS, POINTS_PER_TENTH, COMBO, RANK_S_TIME, RANK_A, RANK_B, QUESTIONS } from "./common.mjs";

const c3 = COMBO.find((c) => c.mult < 2) || COMBO[COMBO.length - 1], c6 = COMBO[0];
const S = Math.round(RANK_S_TIME * 100);
const tl = (m) => TIME_LIMIT[m].normal;

export default {
  slug: "guide",
  modified: "2026-12-12",
  en: {
    title: "How to Play NoteFlash: Modes, Levels, Ranks, and Weak Notes",
    heading: "How to play NoteFlash",
    nav: "How to play",
    description: "How to play NoteFlash, the note reading game: answer with the piano keys, the three modes, ten levels, score and rank, weak-note practice, and settings (including playing with the sound off).",
    body: () => `
<p class="lead">A note appears on the staff; you press its key on the piano before the time bar runs out. ${QUESTIONS} questions make one stage. This page shows every screen of the game.</p>
${toc("On this page", [["start", "Choose a mode and a level"], ["answer", "Answer with the piano keys"], ["score", "Score and rank"], ["levels", "The ten levels"], ["weak", "Weak notes"], ["settings", "Settings"]])}

<h2 id="start">1. Choose a mode and a level</h2>
<p>Press <b>Start</b>, then pick a mode at the top and a level below it.</p>
<ul>
  <li><b>1 note</b>: one note at a time. Start here.</li>
  <li><b>2 notes</b> and <b>3 notes</b>: two or three notes sounding together (intervals and chords, all within one octave).</li>
</ul>
<p>At first only Level 1 is open. Clear a level with rank <b>A</b> or <b>S</b> to open the next one. Each level shows your best rank and score.</p>
${shot("en", "stages", "The stage select screen: the 1 note tab is selected; Level 1 shows rank A and Level 2 is open, Levels 3 to 10 are locked.", "After clearing Level 1 with rank A, Level 2 opens.")}

<h2 id="answer">2. Answer with the piano keys</h2>
<p>A note appears on the staff, and the bar at the top starts to shrink. Press the key of that note before the bar runs out. The answer is the <b>note name</b>, so any octave is right: for a C on the staff, any C key on the piano is correct. C♯ and D♭ are the same key.</p>
${shot("en", "play", "The play screen: a treble staff with a whole note on a ledger line below it (middle C), the time bar at the top, and a piano keyboard at the bottom.", "Question 3 of 10: the note on the ledger line under the staff is middle C.")}
<ul>
  <li><b>Time</b>: ${tl("single")} seconds for 1 note, ${tl("dyad")} for 2 notes, ${tl("triad")} for 3 notes.</li>
  <li><b>2 and 3 notes</b>: press each key of the chord, in any order. A pressed key stays selected; press it again to unselect it. The answer is checked when you have selected as many keys as there are notes.</li>
  <li><b>On a computer</b>, the keys A W S E D F T G Y H U J play C4 to B4, like a piano keyboard on the letter rows.</li>
  <li>The key you press sounds at the height written on the staff when it is right, so you also hear what the note sounds like.</li>
</ul>

<h2 id="score">3. Score and rank</h2>
<p>After ${QUESTIONS} questions you see the result.</p>
<ul>
  <li><b>Score</b>: ${BASE_POINTS} points for each right answer, plus ${POINTS_PER_TENTH} point for each 0.1 second left. From ${c3.from} right answers in a row the points are ×${c3.mult}, from ${c6.from} in a row ×${c6.mult}.</li>
  <li><b>Rank</b>: <b>S</b> – all ${QUESTIONS} right and fast (on average within ${S}% of the time); <b>A</b> – ${RANK_A} or more right; <b>B</b> – ${RANK_B} or more; <b>C</b> – fewer. A or S clears the level.</li>
</ul>
${shot("en", "result", "The result screen: rank A, score 1416, 8 of 10 right, average time 0.2 seconds, best combo 4, with the notes New record, Cleared, and Lv2 is open, and the buttons Next level, Play again, Practice the missed notes, Stages, Title, and See the notes on the keys.", "Below the buttons, “Review” shows every question with its answer and your time.")}
<p>If you beat your best score with rank S on a later try, a congratulation message appears with a button to share your result.</p>
<p><b>See the notes on the keys</b> (also on the title screen, under Start) shows every note of the game on a staff, with a keyboard below. Choose the clef and the key: tap a note to hear it and light its key, or press a key to light its notes. A key that is not in the chosen key shows its sharp, flat, or natural beside the notes.</p>

<h2 id="levels">4. The ten levels</h2>
<p>Each level adds one new thing, so the step from one level to the next stays small: a wider range, then ledger lines, the bass clef, both clefs mixed, key signatures, a few accidentals, and finally the grand staff.</p>
${levelTable("en")}
<p>Levels 1 to 7 use only the white keys. The bass clef starts with the notes around its F (Level 5), then the whole staff (Level 6). Sharps and flats come mostly from the key signature (from Level 8); single accidentals (♯, ♭, ♮ on one note) appear only in Levels 9 and 10.</p>

<h2 id="weak">5. Weak notes</h2>
<p>Every answer in a stage is recorded for each note on each staff. Open <b>Records</b> from the title screen to see two keyboards for each clef: <b>accuracy</b> (darker blue = more misses) and <b>slowness</b> (darker orange = you took more of the time). Tap a key to see its numbers; a table view is also there.</p>
${shot("en", "records", "The records screen: the Practice weak notes button, and keyboard-shaped heat maps of accuracy and slowness for the treble clef, with the keys C4 and D4 in darker blue.", "C4 and D4 were missed once each, so they are darker blue.")}
<p><b>Practice weak notes</b> makes ${QUESTIONS} single-note questions that favour the notes you miss or answer slowly. There is no time limit, so take your time. Practice does not change your stage records or the records of each note.</p>
<p>After a game with misses, <b>Practice the missed notes</b> on the result screen asks the questions you missed, in random order, also without a time limit. A question you get right in practice stays for the next practice.</p>


<h2 id="settings">6. Settings</h2>
<p>Open the menu (the gear at the top right) → <b>Settings</b>.</p>
<ul>
  <li><b>Key labels</b>: show note names on the keys: C D E, Do Re Mi, ドレミ, 도레미, German (H), До Ре Ми, movable Do, numbers (jianpu), sargam, or none. Movable Do, numbers, and sargam follow the key signature of each question.</li>
  <li><b>Show the right keys after a miss</b> and the <b>colour hint</b> (keys and notes coloured by letter name) help at the start.</li>
  <li><b>Volume</b> and <b>sound effects</b>. At volume 0 the game makes no sound at all and works the same, so you can play on the train or in a quiet room.</li>
  <li><b>Reset all records</b>: press it twice. Settings are kept.</li>
</ul>
<div class="note"><p>Your records are saved in this browser only (nothing is sent anywhere). After the first visit the game also works offline; on a phone, “Add to Home Screen” opens it like an app.</p></div>
`,
  },
  ja: {
    title: "NoteFlash の遊び方：モード・レベル・ランク・苦手な音の練習",
    heading: "NoteFlash の遊び方",
    nav: "遊び方",
    description: "譜読みゲーム NoteFlash の遊び方。ピアノの鍵盤での答え方、3 つのモード、10 のレベル、スコアとランク、苦手な音の練習、設定（音なしで遊ぶ方法も）を画面つきで説明します。",
    body: () => `
<p class="lead">五線譜に音符が出たら、時間のバーがなくなる前に、その音の鍵盤を押します。${QUESTIONS} 問で 1 ステージです。このページでは、ゲームのすべての画面を順に説明します。</p>
${toc("このページの内容", [["start", "モードとレベルを選ぶ"], ["answer", "鍵盤で答える"], ["score", "スコアとランク"], ["levels", "10 のレベル"], ["weak", "苦手な音"], ["settings", "設定"]])}

<h2 id="start">1. モードとレベルを選ぶ</h2>
<p><b>スタート</b>を押し、上のタブでモードを、その下でレベルを選びます。</p>
<ul>
  <li><b>単音</b>：音符が 1 つずつ出ます。まずはここから。</li>
  <li><b>2音</b>・<b>3音</b>：同時に鳴る 2 つ・3 つの音（音程と和音。どれも 1 オクターブの中）が出ます。</li>
</ul>
<p>最初は Lv1 だけが開いています。ランク <b>A</b> か <b>S</b> でクリアすると、次のレベルが開きます。レベルのボタンには、そのレベルのベストのランクとスコアが出ます。</p>
${shot("ja", "stages", "ステージ選択の画面。単音のタブが選ばれ、Lv1 にランク A、Lv2 が開いていて、Lv3〜Lv10 は鍵のマーク。", "Lv1 を A でクリアすると Lv2 が開きます。")}

<h2 id="answer">2. 鍵盤で答える</h2>
<p>五線譜に音符が出ると、上のバーが縮み始めます。バーがなくなる前に、その音の鍵盤を押します。答えは<b>音名</b>なので、どのオクターブの鍵盤でも正解です（五線譜のドなら、どのドの鍵盤でも正解）。C♯ と D♭ は同じ鍵盤です。</p>
${shot("ja", "play", "プレイ画面。ト音記号の五線の下の加線に全音符（真ん中のド）、上に時間のバー、下にピアノの鍵盤。", "10 問中 3 問目。五線の下の加線の音は真ん中のドです。")}
<ul>
  <li><b>制限時間</b>：単音 ${tl("single")} 秒、2音 ${tl("dyad")} 秒、3音 ${tl("triad")} 秒。</li>
  <li><b>2音・3音</b>：和音のすべての音の鍵盤を、好きな順番で押します。押した鍵盤は選択されたままになり、もう一度押すと解除できます。音符の数だけ選ぶと判定します。</li>
  <li><b>パソコン</b>では、キーボードの A W S E D F T G Y H U J で C4〜B4 を弾けます（文字の 2 段をピアノの鍵盤に見立てた並び）。</li>
  <li>正解の鍵盤は、楽譜に書かれた高さの音で鳴ります。音符の音の高さも耳で覚えられます。</li>
</ul>

<h2 id="score">3. スコアとランク</h2>
<p>${QUESTIONS} 問が終わると結果が出ます。</p>
<ul>
  <li><b>スコア</b>：正解 1 問で ${BASE_POINTS} 点に、残り時間 0.1 秒ごとに ${POINTS_PER_TENTH} 点を足します。${c3.from} 問連続正解から ×${c3.mult}、${c6.from} 問連続から ×${c6.mult}。</li>
  <li><b>ランク</b>：<b>S</b> は ${QUESTIONS} 問すべて正解で、平均回答時間が制限時間の ${S}% 以内。<b>A</b> は ${RANK_A} 問以上、<b>B</b> は ${RANK_B} 問以上、<b>C</b> はそれ未満。A 以上でクリアです。</li>
</ul>
${shot("ja", "result", "結果画面。ランク A、スコア 1416、正解数 8/10、平均回答時間 0.2 秒、最大コンボ 4。自己ベスト更新・クリア・Lv2 が開きました の表示と、次のレベル・もう一度・間違った音を練習・ステージ選択・タイトル・音符と鍵盤を見てみるのボタン。", "ボタンの下の「振り返り」で、全問の答えと回答時間を見られます。")}
<p>2 回目以降の挑戦で、S ランクで自己ベストを更新すると、お祝いのメッセージと結果をシェアするボタンが出ます。</p>
<p><b>音符と鍵盤を見てみる</b>（タイトル画面のスタートの下にもあります）では、ゲームに出るすべての音符が五線譜に並び、その下に鍵盤が出ます。音部記号と調を選び、音符をタップするとその音が鳴って鍵盤に色が付きます。鍵盤を押すと、その音の音符に色が付きます。選んだ調にない音なら、♯・♭・♮ が音符の横に出ます。</p>

<h2 id="levels">4. 10 のレベル</h2>
<p>1 レベルで新しく入るものは 1 つだけなので、段差は小さくなっています。音域が広がり、加線、ヘ音記号、両方の記号の混在、調号、少しの臨時記号、最後に大譜表です。</p>
${levelTable("ja")}
<p>Lv1〜Lv7 は白鍵だけです。ヘ音記号は、まず基準のファのまわりの音（Lv5）、次に五線全体（Lv6）です。♯・♭ は主に調号から出ます（Lv8 から）。1 つの音符だけに付く臨時記号（♯・♭・♮）は Lv9 と Lv10 だけです。</p>

<h2 id="weak">5. 苦手な音</h2>
<p>ステージの答えはすべて、譜表と音ごとに記録されます。タイトル画面の<b>記録</b>を開くと、ト音記号・ヘ音記号それぞれに 2 つの鍵盤の図が出ます。<b>正解率</b>（青が濃いほどまちがいが多い）と<b>遅さ</b>（橙が濃いほど時間を多く使った）です。鍵盤を押すと数字が出ます。表でも見られます。</p>
${shot("ja", "records", "記録の画面。苦手な音を練習 のボタンと、ト音記号の正解率と遅さの鍵盤の図。C4 と D4 の鍵盤が濃い青。", "C4 と D4 を 1 回ずつまちがえたので、濃い青になっています。")}
<p><b>苦手な音を練習</b>は、まちがえた音・答えるのが遅かった音ほど多く出る、単音の ${QUESTIONS} 問です。時間制限はないので、ゆっくり考えられます。練習では、ステージの記録も音ごとの記録も変わりません。</p>
<p>まちがえた問題があったときは、結果画面の<b>間違った音を練習</b>で、その問題をランダムな順番で練習できます。これも時間制限なしです。練習で正解しても、次の練習にもまた出ます。</p>


<h2 id="settings">6. 設定</h2>
<p>右上の歯車のメニュー → <b>設定</b>で変えられます。</p>
<ul>
  <li><b>鍵盤のラベル</b>：鍵盤に音名を表示します。ドレミ・C D E・Do Re Mi・도레미・ドイツ音名（H）・До Ре Ми・移動ド・数字譜・サルガム・なし。移動ド・数字譜・サルガムは、問題ごとの調号に合わせて変わります。</li>
  <li><b>ミスしたら正しい鍵盤を光らせる</b>と<b>色分けのヒント</b>（鍵盤と音符を音名ごとの色に）は、慣れるまでの助けに。</li>
  <li><b>音量</b>と<b>効果音</b>。音量を 0 にすると音はまったく出ず、同じように遊べます。電車の中や静かな場所でもどうぞ。</li>
  <li><b>記録をすべてリセット</b>：2 回押すと消えます。設定は残ります。</li>
</ul>
<div class="note"><p>記録はこのブラウザの中にだけ保存されます（どこにも送られません）。一度開いたあとはオフラインでも遊べます。スマホでは「ホーム画面に追加」すると、アプリのように開けます。</p></div>
`,
  },
  ko: {
    title: "NoteFlash 하는 법: 모드·레벨·랭크·약한 음 연습",
    heading: "NoteFlash 하는 법",
    nav: "하는 법",
    description: "악보 읽기 게임 NoteFlash 하는 법. 피아노 건반으로 답하는 법, 3가지 모드, 10단계 레벨, 점수와 랭크, 약한 음 연습, 설정(소리 없이 하는 법 포함)을 화면과 함께 설명합니다.",
    body: () => `
<p class="lead">오선에 음표가 나오면 시간 막대가 다 줄기 전에 그 음의 건반을 누릅니다. ${QUESTIONS}문제가 한 스테이지입니다. 이 페이지에서는 게임의 모든 화면을 순서대로 설명합니다.</p>
${toc("이 페이지의 내용", [["start", "모드와 레벨 고르기"], ["answer", "건반으로 답하기"], ["score", "점수와 랭크"], ["levels", "10단계 레벨"], ["weak", "약한 음"], ["settings", "설정"]])}

<h2 id="start">1. 모드와 레벨 고르기</h2>
<p><b>시작</b>을 누르고, 위의 탭에서 모드를, 그 아래에서 레벨을 고릅니다.</p>
<ul>
  <li><b>단음</b>: 음표가 하나씩 나옵니다. 여기서 시작하세요.</li>
  <li><b>2음</b>·<b>3음</b>: 동시에 울리는 2개·3개의 음(음정과 화음, 모두 한 옥타브 안)이 나옵니다.</li>
</ul>
<p>처음에는 Lv1만 열려 있습니다. 랭크 <b>A</b>나 <b>S</b>로 클리어하면 다음 레벨이 열립니다. 레벨 버튼에는 그 레벨의 최고 랭크와 점수가 나옵니다.</p>
${shot("ko", "stages", "스테이지 선택 화면. 단음 탭이 선택되어 있고, Lv1에 랭크 A, Lv2가 열려 있으며 Lv3~Lv10은 자물쇠 표시.", "Lv1을 A로 클리어하면 Lv2가 열립니다.")}

<h2 id="answer">2. 건반으로 답하기</h2>
<p>오선에 음표가 나오면 위의 막대가 줄어들기 시작합니다. 막대가 다 줄기 전에 그 음의 건반을 누르세요. 답은 <b>음이름</b>이므로 어느 옥타브의 건반이든 정답입니다(오선의 도라면 어느 도 건반이든 정답). C♯과 D♭은 같은 건반입니다.</p>
${shot("ko", "play", "플레이 화면. 높은음자리표 오선 아래 덧줄에 온음표(가운데 도), 위에 시간 막대, 아래에 피아노 건반.", "10문제 중 3번째. 오선 아래 덧줄의 음은 가운데 도입니다.")}
<ul>
  <li><b>제한 시간</b>: 단음 ${tl("single")}초, 2음 ${tl("dyad")}초, 3음 ${tl("triad")}초.</li>
  <li><b>2음·3음</b>: 화음의 모든 음의 건반을 원하는 순서로 누릅니다. 누른 건반은 선택된 채로 남고, 한 번 더 누르면 해제됩니다. 음표 수만큼 고르면 판정합니다.</li>
  <li><b>컴퓨터</b>에서는 키보드의 A W S E D F T G Y H U J로 C4~B4를 칠 수 있습니다(글자 두 줄을 피아노 건반처럼 배치).</li>
  <li>정답 건반은 악보에 적힌 높이의 소리로 울립니다. 음표의 음높이도 귀로 익힐 수 있습니다.</li>
</ul>

<h2 id="score">3. 점수와 랭크</h2>
<p>${QUESTIONS}문제가 끝나면 결과가 나옵니다.</p>
<ul>
  <li><b>점수</b>: 정답 한 문제에 ${BASE_POINTS}점, 남은 시간 0.1초마다 ${POINTS_PER_TENTH}점을 더합니다. ${c3.from}문제 연속 정답부터 ×${c3.mult}, ${c6.from}문제 연속부터 ×${c6.mult}.</li>
  <li><b>랭크</b>: <b>S</b>는 ${QUESTIONS}문제 모두 정답이고 평균 응답 시간이 제한 시간의 ${S}% 이내. <b>A</b>는 ${RANK_A}문제 이상, <b>B</b>는 ${RANK_B}문제 이상, <b>C</b>는 그 미만. A 이상이면 클리어입니다.</li>
</ul>
${shot("ko", "result", "결과 화면. 랭크 A, 점수 1416, 정답 8/10, 평균 응답 시간 0.2초, 최대 콤보 4. 최고 기록 경신·클리어·Lv2가 열렸습니다 표시와 다음 레벨·다시 하기·틀린 음 연습하기·스테이지 선택·타이틀·음표와 건반 보기 버튼.", "버튼 아래의 '돌아보기'에서 모든 문제의 답과 응답 시간을 볼 수 있습니다.")}
<p>두 번째 도전부터 S 랭크로 최고 기록을 경신하면 축하 메시지와 결과 공유 버튼이 나옵니다.</p>
<p><b>음표와 건반 보기</b>(타이틀 화면의 시작 아래에도 있습니다)에서는 게임에 나오는 모든 음표가 오선보에 늘어서고 그 아래에 건반이 나옵니다. 음자리표와 조를 고르고 음표를 누르면 그 음이 울리고 건반에 색이 칠해집니다. 건반을 누르면 그 음의 음표에 색이 칠해집니다. 고른 조에 없는 음이면 ♯·♭·♮가 음표 옆에 나옵니다.</p>

<h2 id="levels">4. 10단계 레벨</h2>
<p>한 레벨에서 새로 들어오는 것은 하나뿐이라 단계 사이의 차이가 작습니다. 음역이 넓어지고, 덧줄, 낮은음자리표, 두 자리표의 혼합, 조표, 약간의 임시표, 마지막으로 큰보표입니다.</p>
${levelTable("ko")}
<p>Lv1~Lv7은 흰건반만 나옵니다. 낮은음자리표는 먼저 기준인 파 주변의 음(Lv5), 다음으로 오선 전체(Lv6)입니다. ♯·♭은 주로 조표에서 나옵니다(Lv8부터). 음표 하나에만 붙는 임시표(♯·♭·♮)는 Lv9와 Lv10에만 있습니다.</p>

<h2 id="weak">5. 약한 음</h2>
<p>스테이지의 모든 답은 보표와 음마다 기록됩니다. 타이틀 화면의 <b>기록</b>을 열면 높은음자리표·낮은음자리표마다 건반 그림이 2개씩 나옵니다. <b>정답률</b>(파랑이 진할수록 많이 틀림)과 <b>느림</b>(주황이 진할수록 시간을 많이 씀)입니다. 건반을 누르면 숫자가 나오고, 표로도 볼 수 있습니다.</p>
${shot("ko", "records", "기록 화면. 약한 음 연습하기 버튼과 높은음자리표의 정답률·느림 건반 그림. C4와 D4 건반이 진한 파랑.", "C4와 D4를 한 번씩 틀려서 진한 파랑이 되었습니다.")}
<p><b>약한 음 연습하기</b>는 틀린 음, 늦게 답한 음일수록 많이 나오는 단음 ${QUESTIONS}문제입니다. 시간 제한이 없어 천천히 생각할 수 있습니다. 연습에서는 스테이지 기록도 음별 기록도 바뀌지 않습니다.</p>
<p>틀린 문제가 있으면 결과 화면의 <b>틀린 음 연습하기</b>로 그 문제를 무작위 순서로 연습할 수 있습니다. 이것도 시간 제한이 없습니다. 연습에서 맞혀도 다음 연습에 다시 나옵니다.</p>


<h2 id="settings">6. 설정</h2>
<p>오른쪽 위 톱니바퀴 메뉴 → <b>설정</b>에서 바꿀 수 있습니다.</p>
<ul>
  <li><b>건반 표시</b>: 건반에 음이름을 표시합니다. 도레미·C D E·Do Re Mi·ドレミ·독일 음이름(H)·До Ре Ми·이동도·숫자보·사르감·없음. 이동도·숫자보·사르감은 문제마다 조표에 맞춰 바뀝니다.</li>
  <li><b>틀리면 정답 건반을 표시</b>와 <b>색깔 힌트</b>(건반과 음표를 음이름별 색으로)는 익숙해질 때까지의 도움입니다.</li>
  <li><b>음량</b>과 <b>효과음</b>. 음량을 0으로 하면 소리가 전혀 나지 않고 똑같이 할 수 있으므로 지하철이나 조용한 곳에서도 할 수 있습니다.</li>
  <li><b>기록 모두 초기화</b>: 두 번 누르면 지워집니다. 설정은 남습니다.</li>
</ul>
<div class="note"><p>기록은 이 브라우저 안에만 저장됩니다(어디에도 보내지 않습니다). 한 번 연 뒤에는 오프라인에서도 할 수 있습니다. 스마트폰에서는 '홈 화면에 추가'하면 앱처럼 열 수 있습니다.</p></div>
`,
  },
};
