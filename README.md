# seventh-code.com

7th Code.（織田美樹男）の本拠地サイト。Astro静的サイトで、GitHub Pagesで公開中。
記事は目次リンク型（正本はZenn / note / Tumblr）。

- 公開URL: https://seventh-code.com/
- カスタムドメイン（`public/CNAME`）とHTTPSは設定済み
- `main` へのpushで GitHub Actions（`.github/workflows/deploy.yml`、`withastro/action` / `package-manager: npm`）がビルドとデプロイを行う

## 開発

```sh
npm install
npm run dev
npm run build
```

## 構成

- `src/data/site.ts` … 外部リンク・記事・プロジェクトのデータ
- `src/layouts/Base.astro` … 共通レイアウト（ヘッダー・フッター）
- `src/styles/global.css` … デザイントークンと共通スタイル
- `src/pages/` … トップ / 記事一覧（`/articles/`）/ プロジェクト一覧（`/projects/`）
- `public/hero.jpg` … トップのヒーロー写真（本人撮影の建築写真）

## デザイン

7thcode.github.io の各プロジェクトPages（Assistant / Morpho / giter / hugging-loader /
mdview / stamp-maker / x3tif）と共通の作りに合わせている。トークンは
`src/styles/global.css` の `:root` にまとめてある。

- 書体: ゴシック系のシステムフォント（Hiragino Sans / Yu Gothic UI / Segoe UI ほか）
- 色: 暗い地 `#0c0c0d`、面 `#151517`、罫線 `#26262a`、文字 `#ebe8e2`、アクセント琥珀 `#e3a857`（x3tif と同じ）
- 幅: 読み幅 760px、広い面 980px
- 見出し: 13px・大文字・字間 0.22em のアクセント色ラベル
- カード: 1px罫線、角丸 14px
- ボタン: ピル型（角丸 999px）
- ダーク表示のみ
