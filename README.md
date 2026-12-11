# Kenya Nishimura ポートフォリオ

https://nishimura87.github.io/portfolio/

Next.js（App Router）の静的書き出しで作り、GitHub Actions で GitHub Pages に公開しています。

## 開発

```bash
npm install
npm run dev
```

http://localhost:3000/portfolio/ で確認できます。

## 文章を直すとき

サイトの文章とデータは `src/content/profile.ts` にまとめています。

## 公開

`main` に push すると `.github/workflows/deploy.yml` がビルドして公開します。
リポジトリの Settings → Pages の Source を「GitHub Actions」にしておく必要があります。
