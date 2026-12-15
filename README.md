# seventh-code.com

7th Code.（織田美樹男）の本拠地サイト。Astro静的サイト、GitHub Pages公開前提。
記事は目次リンク型（正本はZenn / note / Tumblr）。

## 開発

```sh
npm install
npm run dev
npm run build
```

## 公開手順（未実施）

1. GitHubリポジトリ作成（例: 7thCode/seventh-code.com）へpush
2. GitHub Pagesを有効化（GitHub Actionsまたはdist公開）
3. Squarespace DNS: Aレコード4本（185.199.108.153 / .109.153 / .110.153 / .111.153）、
   www CNAME → 7thCode.github.io。既存レコード（メール等）を確認してから。
4. HTTPS有効化を確認

`public/CNAME` に seventh-code.com を置いてある。
