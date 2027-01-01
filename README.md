# MikanSlice

MikanSliceのWebサイトです。現在は準備中のページを表示しています。

## 概要

- Next.js 16 / React 19によるWebアプリケーション
- pnpmワークスペースとTurborepoによるモノレポ構成
- TypeScript、ESLint、Prettierを使用
- Node.js 26とpnpm 12を想定

## ディレクトリ構成

```text
.
├── apps/
│   └── web/          # Next.jsアプリケーション
├── tooling/
│   ├── eslint/       # 共有ESLint設定
│   ├── prettier/     # 共有Prettier設定
│   ├── tailwind/     # 共有Tailwind CSS設定
│   └── typescript/   # 共有TypeScript設定
├── Dockerfile        # マルチステージ本番イメージ
└── turbo.json        # Turborepoタスク設定
```

## 必要環境

- Node.js 26
- pnpm 12

Corepackを使用する場合は、リポジトリで指定されたpnpmバージョンを有効化できます。

```sh
corepack enable
corepack prepare pnpm@12.29.0 --activate
```

## セットアップ

リポジトリのルートで依存関係をインストールします。

```sh
pnpm install
```

## 開発

すべてのワークスペースで開発サーバーを起動します。

```sh
pnpm dev
```

Webアプリケーションのみ起動する場合は次のコマンドを使用します。

```sh
pnpm --filter web dev
```

起動後、ブラウザで <http://localhost:3000> を開いてください。

## コマンド

| コマンド              | 説明                             |
| --------------------- | -------------------------------- |
| `pnpm dev`            | ワークスペースを開発モードで起動 |
| `pnpm build`          | ワークスペースをビルド           |
| `pnpm lint`           | ワークスペースをlint             |
| `pnpm typecheck`      | TypeScript型チェック             |
| `pnpm format:all`     | リポジトリ全体のPrettierチェック |
| `pnpm format:all:fix` | リポジトリ全体をPrettierで整形   |
| `pnpm clean`          | 各ワークスペースの生成物を削除   |

特定のワークスペースだけを対象にする場合は、Turborepoのフィルターを利用できます。

```sh
pnpm turbo build --filter=web
pnpm turbo lint --filter=web
pnpm turbo typecheck --filter=web
```

## Docker

本番イメージをビルドします。

```sh
docker build -t mikanslice-www .
```

コンテナを起動します。

```sh
docker run --rm -p 3000:3000 mikanslice-www
```

コンテナはポート3000でNext.jsサーバーを公開します。

## ライセンス

MIT License - 詳細は [LICENSE](LICENSE) を参照してください。
