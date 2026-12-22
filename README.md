<div align="center">

# neko3cs | Portfolio

Web フロントエンドとエンタープライズソフトウェアの間で、ものづくりをしています。

**[🔗 portfolio.neko3cs.net](https://portfolio.neko3cs.net)**

</div>

---

## About

私のポートフォリオサイトです。プロフィール、スキル、経歴、作ったもの、ブログ、連絡先をひとつのページにまとめています。

- **Web フロントエンドエンジニア**
- **エンタープライズソフトウェアエンジニア**

関心のある分野は、Web フロントエンド、UI/UX、自動化、QA です。

## 開発者向け

`pnpm install` で依存パッケージをインストールし、`pnpm start` で開発サーバーを起動します。

変更を提出する前に、次のコマンドで `src/` を確認してください。

- `pnpm lint` でアプリ、SSR、テストの TypeScript を Oxlint で検査します。警告もエラーとして扱います。
- `pnpm format:check` で TypeScript、HTML、CSS の書式を確認します。差分がある場合は `pnpm format` で Oxfmt による整形を適用します。

VS Code では推奨拡張機能の Angular Language Service と Oxc を利用できます。その他の開発手順や注意点は [AGENTS.md](./AGENTS.md) にまとめています。

## 失ったときの作り直し（復旧）

Cloudflare や GitHub の設定を失ったときの復旧手順は [docs/recovery.md](./docs/recovery.md) にまとめています。

- Worker とカスタムドメイン（`portfolio.neko3cs.net`）は Wrangler（`wrangler.jsonc`）で管理しています。
- このリポジトリの `main` ブランチ保護ルールセットは Terraform（`terraform/`）で管理しています。
- `neko3cs.net` ゾーン共通の設定・DNS レコード・リダイレクトルールは [neko3cs/neko3csnet-infra](https://github.com/neko3cs/neko3csnet-infra) で管理しています。

## License

[LICENSE](./LICENSE) を参照してください。
