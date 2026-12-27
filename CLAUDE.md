# NoteFlash

五線譜に出た音符・和音を、時間内にピアノの鍵盤で答える譜読み練習ゲーム。公開 URL: https://ktkwmr.com/noteflash/ （日本語: /noteflash/ja/、韓国語: /noteflash/ko/）
構成・開発の詳細は README.md。

## 共通ベースライン
- 独自機能以外の共通項目は ktkwmr/webapp-baseline（非公開）の WEBAPP_BASELINE.md に従う。
  セッションに無ければ add_repo（read。更新するときは push）で追加して読む。
- 各項目の状態は docs/baseline-status.md に記録する。
- どのアプリにも当てはまる新しい作業・設定・落とし穴が出てきたら、作業の最後に
  ベースラインへの追記案を出す（ユーザーが了承したらベースラインのリポジトリに PR）。
- 共通部分のファイル（`wrangler.jsonc`、`public/_headers`、`sw.js`、workflows など）を直したら、`webapp-baseline/templates/` の同じファイルも直す案を出す。

## このアプリの値
- スラッグ: `noteflash` / ドメイン: `ktkwmr.com` / 言語: en（既定）+ ja（`/ja/`）+ ko（`/ko/`。about・privacy も `/ko/<slug>/`）
- 運営者: ktkwmr / 問い合わせ: ktkwmrdev@gmail.com（公開用）・GitHub Issues
- Cloudflare Web Analytics token: `5c53079cb9a64d819d1ca53e8533ca63`（ほかのアプリと同じサイト）
- ホスティング: Cloudflare Workers 静的アセット。別 Worker `noteflash` に Route `ktkwmr.com/noteflash*` だけを割り当てる（ベースライン §0 の A）。
  ドメイン直下（トップページ・`robots.txt`・ルートの `sitemap.xml`・ルートの 404）は `ktkwmr/ktkwmr.com`（Worker `ktkwmr-home`）。このアプリの sitemap は `/noteflash/sitemap.xml`。
- ライセンス: MIT。音楽記号は Bravura（SIL OFL 1.1）の字形を SVG のパスとして `glyphs.mjs` に入れている（フォントファイルは配信しない）。
- 広告: なし（2026-12-10 の判断。入れるときは NoteNamer と同じアンカー広告だけ、CSP・プライバシーの説明も直す）。
- 計測: Cloudflare Web Analytics だけ。§17（Zaraz + GA4）は未導入（入れるかは公開後に決める）。

## ルール
- 手で編集するのは `public/noteflash/index.html`・`*.mjs`（`glyphs.mjs` を除く）・`sw.js`・`manifest.json`、`scripts/`、`tests/`。
  生成ファイルは編集しない:
  - `public/noteflash/ja/index.html`・`ko/index.html` → `node scripts/build-ja.mjs`
  - `guide/`・`faq/`・記事（`read-faster/`・`bass-clef/`・`key-signatures/`）・`about/`・`privacy/`（と `ja/`・`ko/` の下）、`sitemap.xml` → `node scripts/build-pages.mjs`（文章は `scripts/pages/*.mjs`、五線の図は `figures.mjs`、数値は `common.mjs` 経由で `config.mjs` から読む）
  - `img/guide/*.png` → `node scripts/render-guide-images.mjs`（画面を変えたら撮り直す）
  - `glyphs.mjs` → `python3 scripts/build-glyphs.py <Bravura.otf>`（fontTools が必要。Bravura は https://github.com/steinbergmedia/bravura）
  - `og-image.png` → `node scripts/render-og-image.mjs`（`scripts/og-image.html`）、`icons/*.png` → `node scripts/render-icons.mjs`
  - 生成ファイルが最新かは `--check`（`npm run check`）で確かめる。
- 画面の文言は `index.html` の `I18N`（en / ja / ko。キーは 3 言語でそろえる。`build-ja.mjs` が確かめる）。`I18N` の閉じかっこは 6 字下げの `};`（`build-ja.mjs` の正規表現）。要素には `data-i18n` / `data-i18n-html` / `data-i18n-attr`、JS で作る文言は `t()`。子要素を持つ要素に `data-i18n` は付けない。
- `ja/`・`ko/` には `<base href="/noteflash/">` がある。モジュールは `importApp("x.mjs")`（`document.baseURI` 基準。Safari はインラインスクリプトの `import()` を `<base>` で解決しない）で読む。
- `note-names.mjs` は ktkwmr/NoteNamer の `public/notenamer/note-names.mjs`（コミット `ef48158`）から必要な部分をコピーした。音名の不具合を直したら、NoteNamer にも移植する案を出す。
- 出題（`generator.mjs`）は乱数を引数で受ける（mulberry32）。デイリーチャレンジは 2026-12-11 にユーザーの指示でなくした（記録の `daily` は読まない）。
- 鍵盤はどの幅でも 1 オクターブ（C4〜B4 の白鍵 7 つ。2026-12-12 にユーザーの指示）。ゲーム中の × は「中断しますか？」のダイアログを出し、開いている間は時間を止める。
- 音なしでも遊べることをアピールする（2026-12-12 にユーザーの指示。タイトル画面・紹介文・meta・FAQ・遊び方）。音量 0 では `audio.mjs` が何も始めない（AudioContext も iPhone の playback セッションも作らないので、ほかのアプリの音楽を止めない）。
- 結果画面の「音符と鍵盤を見てみる」（2026-12-12 にユーザーの指示。最初の名前「音階を確認」は堅いので変えた）: ゲームに出るすべての音符（音部記号ごとに全レベルの最低〜最高。`generator.mjs` の `scaleNotes`）を選んだ調で五線に並べ、音符 → 鍵盤・鍵盤 → 音符の両方向で色を付ける。調にない鍵盤は `spellOutside` の綴り（調号を打ち消す ♮ を優先、次に ♯ 系の調と ハ長調は ♯、♭ 系の調は ♭）で、その字の音符の横に記号を出す。描画は `staff.mjs` の `renderScale`（音部記号・調号は固定、音符だけ横にスクロール。スマホでも見える自前のスクロールバー付き）。開いたときは、その音部記号の線の音（ト音 G4・ヘ音 F3）を真ん中に出す。鍵盤を押したときは、ト音記号では鍵盤と同じオクターブ（C4〜B4。ドは下のド）、ヘ音記号では F3 に一番近い音符を真ん中に出す。タイトル画面のスタートの下からも開ける。
- 練習（苦手な音を練習・結果画面の「間違った音を練習」）は時間制限なし（2026-12-12 にユーザーの指示）。時間のバーを隠し、結果にスコア・ランクを出さない。練習の答えは音ごとの記録（`notes`）に入れない（時間制限がなく速さが測れないため）。「間違った音を練習」は直前のゲームでまちがえた問題（同じ問題は 1 つに）を `generator.mjs` の `missPractice` で 10 問にする（1 巡ごとにシャッフル、同じ問題を続けない）。練習で正解しても問題は減らない（練習の結果画面からはもとの問題で続ける）。
- 判定は音高クラス（オクターブ違いも正解）。和音は押した鍵の音高クラスの集合が答えと同じなら正解。
- レベルは 10 段階（2026-12-11 にユーザーの指示で 5 → 10。5 段階では Lv3 で急に難しくなり離脱しそうだったため）。1 レベルで新しい要素は 1 つ（音域 → 加線 → ヘ音記号 → 両方 → 調号 → 臨時記号 → 大譜表）。ヘ音記号は 2 段階（2026-12-12 にユーザーの指示: Lv5 は基準のファのまわり D3〜A3、Lv6 で G2〜C4。いきなり五線全体だと難しいため）。♯・♭ は「調号中心」（2026-12-10 にユーザーが選択）: Lv8 から調号、Lv9・10 で臨時記号を少し。値は `config.mjs`（`tests/generator.test.mjs` が段差の大きさを確かめる）。HARD は Lv10 のクリアで出る。HARD は裏面の位置付け（2026-12-12 にユーザーの指示）なので、紹介文・遊び方・FAQ・説明文（meta）では説明しない（アプリでは出現したときの表示だけ）。
- 記録は `localStorage` の `noteflash-state`（`storage.mjs`。読み込んだ値は検証してから使う）。形を変えるときは `v` を上げ、古い形を読めるようにする。
- 音（`audio.mjs`）は iPhone のマナーモード対策（`audioSession.type = "playback"`・無音の `<audio>`）と、running のまま時計が止まる context の作り直し（ベースライン 9-19・9-22）を入れている。iPhone の実機での確認はユーザーに頼む。
- 記事（ベースライン §10）: 遊び方・FAQ・知識記事 3 本（2026-12-11）。PR のプレビューで人が読んでからマージする（観点は `docs/article-review.md`）。FAQ に「広告なし」と書いているので、広告を入れるときは直す。記事を足したら `build-pages.mjs` の `PAGES`、アプリのフッター（`I18N` の `foot.guides`）、ktkwmr.com の `home.mjs` の `guides` も直す。
- 外部ホストを足したら `public/_headers` の CSP と、プライバシーの説明（アプリ内の `privacy.body`、README）を同じ PR で直し、`ktkwmr/ktkwmr.com` の `scripts/pages/app-notes.mjs`（ポリシーの元データ）を直す PR も出す。
- トップページ（https://ktkwmr.com/）のアプリ一覧にこのアプリを載せる（`ktkwmr/ktkwmr.com` の `scripts/pages/home.mjs` の `APPS`・`ICON`・`PREVIEW`・`tags`、`public/robots.txt` の `Sitemap:` 行）。アプリ名・説明・アイコンを変えたら、そちらにも PR を出す（ベースライン §2-16）。
- 作業はブランチ → PR → Cloudflare のプレビュービルド確認 → squash マージ。
- 動作確認: `npm test`、`npm run check`、`npx wrangler dev` ＋ `scripts/test/e2e.mjs`（Playwright の Chromium。`_headers` の CSP を付けて配信し、390×844・1280×800・844×390 で全画面を通す。CSP 違反・コンソールエラー 0 件）。Claude の環境では `NODE_PATH=$(npm root -g)` を付ける。
- 本番サイト・Cloudflare 管理画面にはこの環境から届かないことが多い。確かめられなかったことは「未確認」と書き、ユーザーに確認手順を伝える。
- 運営者情報とプライバシーポリシーは全アプリ共通の 1 ページ（`ktkwmr/ktkwmr.com` の `/about/`・`/privacy/`。2026-12-26 に統合）。このアプリの分は `/privacy/#noteflash` に出る。`/noteflash/about/`・`/noteflash/privacy/` は `public/_redirects` で転送する（韓国語の `ko/about/`・`ko/privacy/` だけはこのリポジトリに残っている。`langs: ['ko']`）。
- 記事の内容を変えたら、そのページの `modified`（`scripts/pages/<slug>.mjs`）も直す。見出しの下の更新日、JSON-LD、sitemap の `lastmod` に出る。
