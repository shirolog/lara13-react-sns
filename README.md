# React + Laravel SNS

React と Laravel 13 を使用して作成したSNS投稿アプリです。

## アプリケーション概要

投稿の作成・編集・削除や、キーワードによる検索ができるシンプルなSNS投稿アプリです。

フロントエンドとバックエンドを分離し、React から Laravel API にリクエストを送信してデータを取得・操作します。

## 使用技術

### フロントエンド
- React
- JavaScript
- Vite
- Bootstrap 5

### バックエンド
- PHP
- Laravel 13
- Laravel API
- MariaDB

## 実装機能

- 投稿一覧表示
- 投稿作成
- 投稿編集
- 投稿削除
- キーワード検索
- 検索解除
- 入力チェック
- 成功・エラーメッセージ表示

## ディレクトリ構成

```text
lara13-sns-react/
├── frontend/    # React
└── backend/     # Laravel API
```

## 環境構築・起動方法

### 1. リポジトリをクローン

```bash
git clone リポジトリURL
cd lara13-sns-react
```

### 2. バックエンドの起動

```bash
cd backend
composer install
```

`.env` を設定し、データベースを作成した後、以下を実行します。

```bash
php artisan key:generate
php artisan migrate
php artisan serve
```

### 3. フロントエンドの起動

別のターミナルで実行します。

```bash
cd frontend
npm install
npm run dev
```

## 今後の改善予定

- ユーザー認証機能
- コメント機能
- いいね機能
