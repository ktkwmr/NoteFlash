# NoteFlash

A note reading game. A note (or an interval, or a chord) appears on the staff: press the piano keys before time runs out.

五線譜に出た音符（2 音・和音も）を、時間切れの前にピアノの鍵盤で答える譜読み練習ゲームです。

**▶ https://ktkwmr.com/noteflash/** (日本語: https://ktkwmr.com/noteflash/ja/ · 한국어: https://ktkwmr.com/noteflash/ko/)

## Features / 機能

- **Three modes × ten levels / 3 モード × 10 レベル**: single notes, two notes, and three notes (half of them major or minor triads). 10 questions per stage, with a time limit per question and a combo bonus. Ranks S / A / B / C; S or A clears the stage and opens the next level. Clearing Lv10 opens the **HARD** levels (shorter time)
  単音・2 音・3 音（半分は長三和音・短三和音）。1 ステージ 10 問、1 問ごとに制限時間、連続正解でボーナス。ランク S／A／B／C、S か A でクリアして次のレベルが開く。Lv10 をクリアすると **HARD**（制限時間が短い）が出る
- **Levels / レベル** (`public/noteflash/config.mjs`): one new thing per level, so it gets harder in small steps. Sharps and flats come mostly from key signatures, with few accidentals
  1 レベルごとに新しい要素を 1 つずつ。♯・♭ は主に調号から、臨時記号は少なめ
  | Lv | Staff / 譜表 | Range / 音域 | Key signatures / 調号 | Accidentals / 臨時記号 |
  |---|---|---|---|---|
  | 1 | Treble / ト音 | C4–G4 | none / なし | none / なし |
  | 2 | Treble / ト音 | C4–C5 | none | none |
  | 3 | Treble / ト音 | C4–G5 | none | none |
  | 4 | Treble / ト音 | A3–C6 (ledger lines / 加線) | none | none |
  | 5 | Bass / ヘ音 | D3–A3 (around F / ファのまわり) | none | none |
  | 6 | Bass / ヘ音 | G2–C4 | none | none |
  | 7 | Treble or bass / ト音かヘ音 | A3–C6, E2–E4 | none | none |
  | 8 | Treble or bass | A3–C6, E2–E4 | up to 2 | none |
  | 9 | Treble or bass | A3–C6, E2–E4 | up to 4 | 15% |
  | 10 | Grand staff / 大譜表 | E2–C6 | up to 5 | 25% |
- **New record with rank S / S ランクの新記録**: beating your best with rank S on a later try opens a congratulation dialog (closed with ×) that invites you to share the result (Web Share, or copied to the clipboard)
  2 回目以降の挑戦で S ランクの新記録を出すと、お祝いのダイアログ（右上の × で閉じる）で結果のシェアを案内（Web Share、使えなければクリップボードにコピー）
- **Weak notes / 苦手な音**: the right answers and slow answers of each note are kept, shown as heatmaps on a keyboard (accuracy and slowness, per staff, with a table view), and “Practice weak notes” asks the notes you get wrong more often
  音ごとの正解・遅れを記録し、鍵盤の形のヒートマップ（正解率・遅さ、譜表ごと、表でも）で表示。「苦手な音を練習」でよくまちがえる音を多めに出題
- **Keyboard / 鍵盤**: multi-touch piano keys, one octave C4–B4 (7 white keys), with sound; PC keys A W S E D F T G Y H U J. Optional key labels in 10 note-name systems (C D E, ドレミ, 도레미, movable Do, …; `note-names.mjs` from ktkwmr/NoteNamer), hints, and colored notes
  1 オクターブの鍵盤（C4〜B4、白鍵 7）、音付き、マルチタッチ。PC は A W S E D F T G Y H U J キー。鍵盤の音名表示（10 種類の書き方）、ヒント、音符の色分けを設定で
- English / Japanese / Korean (`/noteflash/ja/` and `/noteflash/ko/` are generated from `index.html`). Installable PWA, works offline. No accounts, no ads; records stay in the browser (localStorage)
  英語・日本語・韓国語。ホーム画面に追加でき、オフラインでも動く。アカウント・広告なし、記録はブラウザの中（localStorage）

## Files / ファイル

| | |
|---|---|
| `public/noteflash/index.html` | The app: markup, styles, `I18N` (en / ja / ko), and the game screens / アプリ本体 |
| `config.mjs` | Levels, time limits, scoring, and ranks / レベル・制限時間・得点・ランク |
| `generator.mjs` | Questions (seeded random, weak-note weights) and answer checking / 出題と判定 |
| `scoring.mjs` | Points, combo, rank, records, and unlocking / 得点・ランク・記録・解放 |
| `staff.mjs`, `glyphs.mjs` | The staff as SVG; music symbols are outlines from Bravura (`scripts/build-glyphs.py`) / 五線譜の SVG |
| `keyboard.mjs`, `audio.mjs`, `storage.mjs`, `note-names.mjs` | Piano keys, sound, saved data, note names / 鍵盤・音・保存・音名 |
| `scripts/build-ja.mjs` | Generates `ja/index.html` and `ko/index.html` / 日本語・韓国語ページを生成 |
| `scripts/build-pages.mjs`, `scripts/pages/` | Guide, FAQ, articles (reading faster, bass clef and ledger lines, key signatures), about and privacy pages (en / ja / ko), and `sitemap.xml` / 遊び方・FAQ・記事・運営者情報・プライバシーポリシー・sitemap。五線の図は `figures.mjs`（アプリの `staff.mjs` と同じ字形） |
| `scripts/render-guide-images.mjs` | Screenshots for the guide (`img/guide/`), taken from the app with Playwright / 遊び方の画面写真 |
| `docs/article-review.md` | What to check before merging article changes / 記事の確認の観点 |

## Development / 開発

No build step and no npm dependencies. ES modules need a web server (`file://` does not work).
ビルドの手順も npm の依存もありません。ES モジュールを使うので、`file://` では動かずサーバーが必要です。

```sh
npx wrangler dev                 # http://localhost:8787/noteflash/ (runs build-ja / build-pages first; _headers applies)
npm test                         # unit tests (node --test)
npm run check                    # generated pages are up to date
NODE_PATH=$(npm root -g) node scripts/test/e2e.mjs   # Playwright: plays every screen at phone, PC, and landscape sizes
```

- Edit `public/noteflash/index.html`, the `.mjs` files, and `scripts/`. Do not edit generated files: `ja/`, `ko/`, the guide and article pages, `about/`, `privacy/`, `sitemap.xml` (`node scripts/build-ja.mjs && node scripts/build-pages.mjs`), and `glyphs.mjs` (`python3 scripts/build-glyphs.py Bravura.otf`).
  手で編集するのは `index.html`・`.mjs`・`scripts/`。生成ファイルは編集しない。
- When the screens change, retake the guide screenshots: `NODE_PATH=$(npm root -g) node scripts/render-guide-images.mjs`. Articles are checked by a person on the PR preview before merging (`docs/article-review.md`).
  画面を変えたら遊び方の画面写真を撮り直す。記事は PR のプレビューで人が読んでからマージする。
- Hosting: Cloudflare Workers static assets, route `ktkwmr.com/noteflash*` (`wrangler.jsonc`). Pushes to `main` deploy; branches get preview URLs.
  ホスティングは Cloudflare Workers の静的アセット。`main` への push で公開、ブランチはプレビュー URL。

## Privacy / プライバシー

The game runs in your browser; answers and records are not sent anywhere. The site is served by Cloudflare (access logs) and counts page views with Cloudflare Web Analytics (no cookies). See the [privacy policy](https://ktkwmr.com/noteflash/privacy/).
ゲームはブラウザの中で動き、答えや記録はどこにも送りません。配信は Cloudflare（アクセスログ）、閲覧数は Cloudflare Web Analytics（Cookie なし）で数えます。詳しくは[プライバシーポリシー](https://ktkwmr.com/noteflash/ja/privacy/)。

## License / ライセンス

[MIT](LICENSE) © 2026 ktkwmr. Music symbols from [Bravura](https://github.com/steinbergmedia/bravura) (SIL Open Font License 1.1, see [THIRD_PARTY_LICENSES.md](public/noteflash/THIRD_PARTY_LICENSES.md)).
