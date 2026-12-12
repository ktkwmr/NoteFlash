// Frequently asked questions (also as FAQPage JSON-LD, from `faq`)
import { faqList } from "./common.mjs";

const en = [
  { id: "free", q: "Is NoteFlash free? Do I need an account?", a: "It is free, with no sign-up and no ads. Open the page and play." },
  { id: "octave", q: "Does the octave matter?", a: "No. The answer is the note name, so any key with that name is right: for a C written on the staff, every C on the keyboard counts. The keyboard shows only one octave, but the right key sounds at the height written on the staff." },
  { id: "enharmonic", q: "Is C♯ the same answer as D♭?", a: "Yes. They are the same key on the piano, so pressing that black key is right for either." },
  { id: "silent", q: "Can I play without sound?", a: "Yes. The notes and the keys are all on screen, so the game works the same with the sound off. Set the volume to 0 in Settings: then the game makes no sound at all, even on an iPhone in silent mode, and it does not stop music you are listening to. Good for the train or a quiet room." },
  { id: "sound", q: "There is no sound.", a: "Tap a piano key once: browsers start sound only after a tap. Check the volume of the device and the volume in Settings. On an iPhone the game plays even in silent mode; if it still stays quiet, close the tab and open the page again. Sound effects for wrong answers and time-outs can be turned off in Settings, while the piano keys still sound." },
  { id: "where", q: "Where are my records saved? Can I use them on another device?", a: "In this browser only (localStorage); nothing is sent to a server, so records do not move to another device or browser. Clearing the site's data in your browser deletes them." },
  { id: "next", q: "How do I open the next level?", a: "Clear the level with rank A (8 or more right out of 10) or S (all right, and fast). See <a href=\"../guide/#score\">Score and rank</a>." },
  { id: "start-level", q: "Which level should I start with?", a: "Level 1, even if you can already read notes: a stage takes about a minute, and the levels open one by one. Each level adds one new thing: Level 4 brings ledger lines, Level 5 the bass clef (the notes around its F first), Level 7 both clefs mixed, and Level 8 key signatures." },
  { id: "names", q: "Can the keys show Do Re Mi (or C D E)?", a: "Yes. In Settings → Key labels: C D E, Do Re Mi, ドレミ, 도레미, German names (H), До Ре Ми, movable Do, numbers (jianpu), sargam, or no labels. Once you know the keyboard, try “none” so you read the staff, not the labels." },
  { id: "keyboard", q: "Can I play with a computer keyboard or a MIDI keyboard?", a: "A computer keyboard: yes, A W S E D F T G Y H U J play C4 to B4. A MIDI keyboard is not supported." },
  { id: "offline", q: "Does it work offline? Can I install it?", a: "After the first visit it works offline. On a phone, “Add to Home Screen” (iPhone: Share → Add to Home Screen) opens it like an app." },
  { id: "kids", q: "Can children or a class use it?", a: "Yes. Nothing is collected and there is no sign-up. Each device keeps its own records, so on a shared device the records mix; Settings → Reset all records clears them." },
];

const ja = [
  { id: "free", q: "無料ですか？ 登録は必要ですか？", a: "無料で、登録も広告もありません。ページを開けばすぐに遊べます。" },
  { id: "octave", q: "オクターブはちがっても正解ですか？", a: "正解です。答えは音名なので、同じ音名の鍵盤ならどれでも正解です（五線譜のドなら、どのドでも）。鍵盤は 1 オクターブしか出ていませんが、正解の鍵盤は楽譜に書かれた高さの音で鳴ります。" },
  { id: "enharmonic", q: "C♯ と D♭ は同じ答えですか？", a: "同じです。ピアノでは同じ鍵盤なので、その黒鍵を押せばどちらでも正解です。" },
  { id: "silent", q: "音なしでも遊べますか？", a: "遊べます。音符も鍵盤もすべて画面に出るので、音を消しても同じように遊べます。設定で音量を 0 にすると、音はまったく出ません（iPhone のマナーモードでも鳴らず、聞いている音楽も止めません）。電車の中や静かな場所での練習にどうぞ。" },
  { id: "sound", q: "音が出ません。", a: "鍵盤を 1 回押してください（ブラウザは、画面に触れるまで音を出しません）。端末の音量と、設定の音量も確かめてください。iPhone ではマナーモードでも鳴るようにしています。それでも鳴らないときは、タブを閉じてページを開き直してください。不正解・時間切れの効果音は設定で消せます（鍵盤の音は鳴ります）。" },
  { id: "where", q: "記録はどこに保存されますか？ ほかの端末でも使えますか？", a: "このブラウザの中（localStorage）にだけ保存します。サーバーには送らないので、ほかの端末やブラウザには引き継げません。ブラウザでこのサイトのデータを消すと、記録も消えます。" },
  { id: "next", q: "次のレベルはどうすれば開きますか？", a: "ランク A（10 問中 8 問以上正解）か S（全問正解で速い）でクリアすると開きます。<a href=\"../guide/#score\">スコアとランク</a>もご覧ください。" },
  { id: "start-level", q: "どのレベルから始めればいいですか？", a: "譜読みに慣れている人も Lv1 からがおすすめです。1 ステージは 1 分ほどで、レベルは順番に開きます。1 レベルで新しい要素が 1 つずつ増えます（Lv4 で加線、Lv5 でヘ音記号（まずファのまわり）、Lv7 で両方の記号が混ざり、Lv8 で調号）。" },
  { id: "names", q: "鍵盤にドレミを表示できますか？", a: "できます。設定の「鍵盤のラベル」で、ドレミ・C D E・Do Re Mi・도레미・ドイツ音名（H）・До Ре Ми・移動ド・数字譜・サルガム・なし から選べます。鍵盤の位置を覚えたら「なし」にすると、ラベルではなく五線譜を読む練習になります。" },
  { id: "keyboard", q: "パソコンのキーボードや MIDI キーボードで弾けますか？", a: "パソコンのキーボードは使えます。A W S E D F T G Y H U J で C4〜B4 です。MIDI キーボードには対応していません。" },
  { id: "offline", q: "オフラインでも使えますか？ アプリとして入れられますか？", a: "一度開いたあとはオフラインでも使えます。スマホでは「ホーム画面に追加」（iPhone は 共有 → ホーム画面に追加）すると、アプリのように開けます。" },
  { id: "kids", q: "子どもやレッスン・授業で使えますか？", a: "使えます。登録はなく、情報も集めません。記録は端末ごとなので、1 台を何人かで使うと記録が混ざります。設定の「記録をすべてリセット」で消せます。" },
];

const ko = [
  { id: "free", q: "무료인가요? 가입이 필요한가요?", a: "무료이고 가입도 광고도 없습니다. 페이지를 열면 바로 할 수 있습니다." },
  { id: "octave", q: "옥타브가 달라도 정답인가요?", a: "정답입니다. 답은 음이름이므로 같은 음이름의 건반이면 어느 것이든 정답입니다(오선의 도라면 어느 도든). 건반은 1옥타브만 보이지만, 정답 건반은 악보에 적힌 높이의 소리로 울립니다." },
  { id: "enharmonic", q: "C♯과 D♭은 같은 답인가요?", a: "같습니다. 피아노에서는 같은 건반이므로 그 검은건반을 누르면 어느 쪽이든 정답입니다." },
  { id: "silent", q: "소리 없이도 할 수 있나요?", a: "할 수 있습니다. 음표와 건반이 모두 화면에 나오므로 소리를 꺼도 똑같이 할 수 있습니다. 설정에서 음량을 0으로 하면 소리가 전혀 나지 않습니다(iPhone 무음 모드에서도 울리지 않고, 듣고 있는 음악도 멈추지 않습니다). 지하철이나 조용한 곳에서 연습할 때 좋습니다." },
  { id: "sound", q: "소리가 나지 않습니다.", a: "건반을 한 번 눌러 주세요(브라우저는 화면을 터치하기 전에는 소리를 내지 않습니다). 기기의 음량과 설정의 음량도 확인해 주세요. iPhone에서는 무음 모드에서도 울리도록 했습니다. 그래도 소리가 나지 않으면 탭을 닫고 페이지를 다시 열어 주세요. 오답·시간 초과 효과음은 설정에서 끌 수 있습니다(건반 소리는 납니다)." },
  { id: "where", q: "기록은 어디에 저장되나요? 다른 기기에서도 쓸 수 있나요?", a: "이 브라우저 안(localStorage)에만 저장합니다. 서버로 보내지 않으므로 다른 기기나 브라우저로 옮길 수 없습니다. 브라우저에서 이 사이트의 데이터를 지우면 기록도 지워집니다." },
  { id: "next", q: "다음 레벨은 어떻게 여나요?", a: "랭크 A(10문제 중 8문제 이상 정답)나 S(모두 정답이고 빠름)로 클리어하면 열립니다. <a href=\"../guide/#score\">점수와 랭크</a>도 참고하세요." },
  { id: "start-level", q: "어느 레벨부터 시작하면 되나요?", a: "악보 읽기에 익숙한 사람도 Lv1부터를 권합니다. 한 스테이지는 1분 정도이고, 레벨은 순서대로 열립니다. 한 레벨에 새로운 요소가 하나씩 늘어납니다(Lv4에서 덧줄, Lv5에서 낮은음자리표(먼저 파 주변), Lv7에서 두 자리표가 섞이고, Lv8에서 조표)." },
  { id: "names", q: "건반에 도레미를 표시할 수 있나요?", a: "할 수 있습니다. 설정의 '건반 표시'에서 도레미·C D E·Do Re Mi·ドレミ·독일 음이름(H)·До Ре Ми·이동도·숫자보·사르감·없음 중에서 고를 수 있습니다. 건반 위치를 익히면 '없음'으로 바꿔서 표시가 아닌 오선을 읽는 연습을 해 보세요." },
  { id: "keyboard", q: "컴퓨터 키보드나 MIDI 키보드로 칠 수 있나요?", a: "컴퓨터 키보드는 쓸 수 있습니다. A W S E D F T G Y H U J가 C4~B4입니다. MIDI 키보드는 지원하지 않습니다." },
  { id: "offline", q: "오프라인에서도 쓸 수 있나요? 앱으로 설치할 수 있나요?", a: "한 번 연 뒤에는 오프라인에서도 쓸 수 있습니다. 스마트폰에서는 '홈 화면에 추가'(iPhone은 공유 → 홈 화면에 추가)하면 앱처럼 열 수 있습니다." },
  { id: "kids", q: "아이들이나 레슨·수업에서 써도 되나요?", a: "됩니다. 가입이 없고 정보도 모으지 않습니다. 기록은 기기마다 남으므로 한 대를 여러 사람이 쓰면 기록이 섞입니다. 설정의 '기록 모두 초기화'로 지울 수 있습니다." },
];

export default {
  slug: "faq",
  faq: true,
  modified: "2026-12-12",
  en: { title: "NoteFlash FAQ: Octaves, Sound, Records, and Levels", heading: "Frequently asked questions", nav: "FAQ", description: "Answers about NoteFlash, the note reading game: does the octave matter, playing without sound, no sound, where records are saved, how to open levels, key labels, offline use.", faq: en, body: () => faqList(en) },
  ja: { title: "NoteFlash のよくある質問：オクターブ・音が出ない・記録・レベル", heading: "よくある質問", nav: "よくある質問", description: "譜読みゲーム NoteFlash のよくある質問。オクターブちがいは正解か、音なしで遊べるか、音が出ないとき、記録の保存先、レベルの開き方、鍵盤のドレミ表示、オフラインでの利用。", faq: ja, body: () => faqList(ja) },
  ko: { title: "NoteFlash 자주 묻는 질문: 옥타브·소리·기록·레벨", heading: "자주 묻는 질문", nav: "자주 묻는 질문", description: "악보 읽기 게임 NoteFlash의 자주 묻는 질문. 옥타브가 달라도 정답인지, 소리 없이 할 수 있는지, 소리가 나지 않을 때, 기록 저장 위치, 레벨 여는 법, 건반 도레미 표시, 오프라인 사용.", faq: ko, body: () => faqList(ko) },
};
