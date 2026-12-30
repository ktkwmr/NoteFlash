# ベースラインの実施状況（NoteFlash）

基準: WEBAPP_BASELINE.md（最終更新 2026-12-12 版）

新規に作ったアプリ（2026-12-10）。リポジトリの外の作業（Cloudflare・トップページ・Search Console など）は 👤 待ち。
状態: ✅ 実装済み / ⚠️ 一部 / ❌ 未実装 / 👤 待ち（人間の作業） / — 対象外

## 0. 変数

| 変数 | 値 |
|---|---|
| アプリ名 | NoteFlash |
| スラッグ | `noteflash` |
| ドメイン | `ktkwmr.com`（§0 の **A**: 別 Worker `noteflash` + Route `ktkwmr.com/noteflash*`） |
| リポジトリ | `ktkwmr/NoteFlash` |
| 運営者・問い合わせ | ktkwmr / ktkwmrdev@gmail.com・GitHub Issues |
| 言語 | en（既定）+ ja（`/ja/`）+ ko（`/ko/`。引き継ぎ資料の指定。NoteNamer と同じ 3 言語） |
| Web Analytics token | ほかのアプリと同じ |
| ライセンス | MIT（2026-12-10 にユーザーが選択） |
| 広告 | なし（2026-12-10 にユーザーが選択） |

## 1. アカウント

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 1-1〜1-6 | アカウント類・開発環境 | ✅ | 既存アプリで実施済み |
| 1-8 | Cloudflare の GitHub App にリポジトリを許可 | 👤 待ち | |

## 2. 土台とホスティング

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 2-1 | wrangler.jsonc | ✅ | `routes`・`workers_dev: false`・`preview_urls: true`・`previews: {}`・`build.command` |
| 2-2 | `/` → `/<slug>/` の転送 | — | ドメイン直下は `ktkwmr/ktkwmr.com` |
| 2-3 | 404.html | ✅ | `wrangler dev` で `/noteflash/nope` が 404 とこのページになることを確認 |
| 2-4, 2-5 | .gitignore・.gitattributes | ✅ | |
| 2-6 | 生成スクリプトの `--check` | ✅ | `build-ja.mjs`・`build-pages.mjs`（`npm run check`、Actions の Test）。`build-glyphs.py --check` はフォントが要るので手元のみ |
| 2-7 | README（英日） | ✅ | |
| 2-8 | LICENSE | ✅ | MIT |
| 2-9 | CLAUDE.md | ✅ | |
| 2-10 | バージョン番号なし・キャッシュ名固定 | ✅ | |
| 2-11 | Cloudflare に接続・ルート設定 | ⚠️ | 2026-12-11 にリポジトリを接続。接続時の `main` のビルドは「Could not detect a directory containing static files」で失敗（`main` はまだ README だけで `wrangler.jsonc`・`public/` がないため。PR #1 のマージで直る）。Production branch が `main` か（Settings → Build）と、Domains タブの Route `ktkwmr.com/noteflash*` はマージ後に確認 |
| 2-13 | 自動デプロイの確認 | 👤 待ち | 最初のマージのあと |
| 2-14 | 2 つ目以降のアプリの設定 | ⚠️ | sitemap は `public/noteflash/sitemap.xml`。Domains タブの Preview URL のオンと、`ktkwmr/ktkwmr.com` の robots.txt の `Sitemap:` 行は 👤 待ち |
| 2-16 | トップページへのアプリの追加 | 👤 待ち | `ktkwmr/ktkwmr.com` の `home.mjs`（`APPS`・`ICON`・`PREVIEW`・`tags`）。公開後に別 PR |
| 2-18 | 最初の push は `main` に | ✅ | `main` に README だけの初期コミットあり（既定ブランチ `main`） |

## 3. PWA

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 3-1〜3-3 | manifest・アイコン・meta | ✅ | アイコンは五線と音符・稲妻・鍵盤 |
| 3-4, 3-5 | sw.js・登録 | ✅ | `CORE` に ja/・ko/ と全モジュール。`wrangler dev` で登録を確認 |
| 3-6 | `file://` 不可の説明 | ✅ | README |
| 3-7 | インストールの案内 | ❌ | 任意 |
| 3-8 | アイコン PNG の生成 | ✅ | `scripts/render-icons.mjs` |
| 3-10 | CDN のライブラリ | — | CDN のライブラリなし |

## 4. 多言語

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 4-1〜4-3 | I18N・言語の決め方・生成 | ✅ | `build-ja.mjs` が ja・ko を生成し、キーのそろいを確かめる。言語の切り替えは設定画面の 3 言語のページへのリンク（言語の記憶はしない） |
| 4-4 | 日本語の検索用タイトル・説明 | ✅ | 「譜読み練習ゲーム｜五線譜の音符をピアノの鍵盤で答える – NoteFlash」（`build-ja.mjs` の `PAGES`。韓国語も同じ所）。運営者の確認待ち |
| 4-6 | 3 言語目 | ✅ | 韓国語。アプリ・about・privacy |
| 4-7 | `<base>` と `document.baseURI` | ✅ | `importApp` |

## 5. SEO と SNS 表示

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 5-1〜5-3 | title・description・canonical・hreflang・OGP | ✅ | |
| 5-4 | og-image.png | ✅ | `scripts/og-image.html`（五線譜の和音・時間のバー・鍵盤） |
| 5-5 | JSON-LD | ✅ | `WebApplication`、`applicationCategory: GameApplication` |
| 5-6, 5-10 | sitemap | ✅ | robots.txt は `ktkwmr/ktkwmr.com`（👤 待ち） |
| 5-7, 5-8 | h1・見えるテキスト | ✅ | アプリの下に h1 と説明 4 段落 |
| 5-11 | スマホでページのスクロールを止めない | ✅ | プレイ中も止めない（画面の高さに収める） |

## 6. セキュリティヘッダー

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 6-1〜6-3 | `_headers`・CSP | ✅ | 外部は Cloudflare Web Analytics だけ。雛形の jsDelivr・wasm・blob を外した |
| 6-4 | CSP 違反 0 件 | ✅ | `wrangler dev` + Chromium（390px・1280px、en/ja/ko、about・privacy・404、SW の 2 回目の訪問）で違反 0 件。エラーは beacon の読み込み失敗だけ（この環境のネットワークが cloudflareinsights を止めているため） |
| 6-5 | Permissions-Policy | ✅ | |

## 7. プライバシー・法務

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 7-1 | アプリ内のプライバシー | ✅ | |
| 7-2 | プライバシーポリシー | ✅ | 制定日 2026-12-10、外部送信規律の表あり |
| 7-3, 7-4 | 運営者情報・問い合わせ | ✅ | |
| 7-6 | 例のコンテンツ | — | ゲームなので不要 |
| 7-7 | 外部リンクの確認 | 👤 待ち | 公開後に人間がブラウザで |

## 8. ライセンス

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 8-1 | THIRD_PARTY_LICENSES.md | ✅ | Bravura（SIL OFL 1.1）を手で記載。フォントファイルは配信せず字形を SVG のパスで使う（OFL の Reserved Font Name に当たらない） |
| 8-2 | 更新スクリプト・Actions | ✅ | CDN なしなので何もしない（`--check` で確認） |
| 8-3 | About で表示 | ✅ | |

## 9. 共通 UI

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 9-1 | 設定メニュー | ✅ | 使い方・設定・プライバシー・このアプリについて・ほかのアプリ |
| 9-2 | 使い方 | ✅ | |
| 9-3 | 状態の保存 | ✅ | `localStorage` の `noteflash-state`（検証してから使う） |
| 9-4 | スマホ対応 | ✅ | 390×844・844×390（横向き）で横スクロールなし、鍵盤が画面に収まる（Playwright）。実機は 👤 待ち |
| 9-8 | アクセシビリティ | ✅ | 五線譜に `role="img"` と名前、ヒートマップに表 |
| 9-9 | 自動テスト | ✅ | 単体 21 件（`npm test`）と Playwright の E2E（`scripts/test/e2e.mjs`） |
| 9-10, 9-11 | 押したときの反応・ダイアログのフォーカス | ✅ | |
| 9-12 | ステータスバーのにじみ | ✅ | ヘッダーは sticky。プレイ中はヘッダーを固定せず `body::before` の帯。iPhone 実機は未確認 |
| 9-14 | アプリの下のサイトのフッター | ✅ | 記事の一覧（`foot.guides`）とポリシー・運営者情報など。遊び方のダイアログからもガイド・FAQ へ |
| 9-18 | 関連アプリへのリンク | ✅ | メイン機能の下の `<nav class="related">` に 3 つ。つながりの強い Note Namer・Note Chain（定義は webapp-baseline の `related-apps.json`、`node scripts/related-apps.mjs` で写す）と、`/more-apps.js`（ktkwmr/ktkwmr.com）がランダムに選ぶほかのアプリ（2026-12-30） |
| 9-19, 9-20, 9-22 | iPhone の音 | ✅ | マナーモード対策・時計が止まった context の作り直し。実機は 👤 待ち |
| 9-25 | 押せるものと押せないものを見た目で分ける | ✅ | タイトル画面の「音を消しても遊べる」は枠なし・消音アイコン付きの文字（`.silent-ok`）。押せるものはボタン・タブ・鍵盤・矢印付きのリンク |

## 10〜17

| # | 項目 | 状態 | メモ |
|---|---|---|---|
| 10 | 記事 | ✅ | 遊び方・FAQ・知識記事 3 本（譜読みを速くする・ヘ音記号と加線・調号）、en/ja/ko。画面写真は `render-guide-images.mjs`、図は `figures.mjs`。10-7 の確認は `docs/article-review.md`。ktkwmr.com の `guides` はマージ後に PR |
| 11-1〜11-3 | Web Analytics | ✅ | 同じ token |
| 11-4 | 本番での beacon 確認 | 👤 待ち | |
| 12-1, 12-2 | Actions | ✅ | `build-ja.yml`・`third-party-licenses.yml`・`test.yml` |
| 12-12 | Artifact で見せる | ✅ | https://claude.ai/artifact/EvD9oij1xLX28CvLTgtb7Y （`scripts/build-preview.mjs`） |
| 13 | 公開直前の確認 | 👤 待ち | |
| 13-4 | GitHub About | 👤 待ち | Description: A note reading game: press the piano key for the note on the staff before time runs out. / Website: https://ktkwmr.com/noteflash/ |
| 14 | Search Console・Bing | 👤 待ち | 公開後に `/noteflash/sitemap.xml` を両方に送る |
| 15 | 広告 | — | 入れない（2026-12-10） |
| 17 | Zaraz + GA4 | — | 初回作成では入れない。公開後に入れるか決める |
