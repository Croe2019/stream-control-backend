<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework. You can also check out [Laravel Learn](https://laravel.com/learn), where you will be guided through building a modern Laravel application.

If you don't feel like reading, [Laracasts](https://laracasts.com) can help. Laracasts contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

## Laravel Sponsors

We would like to extend our thanks to the following sponsors for funding Laravel development. If you are interested in becoming a sponsor, please visit the [Laravel Partners program](https://partners.laravel.com).

### Premium Partners

- **[Vehikl](https://vehikl.com)**
- **[Tighten Co.](https://tighten.co)**
- **[Kirschbaum Development Group](https://kirschbaumdevelopment.com)**
- **[64 Robots](https://64robots.com)**
- **[Curotec](https://www.curotec.com/services/technologies/laravel)**
- **[DevSquad](https://devsquad.com/hire-laravel-developers)**
- **[Redberry](https://redberry.international/laravel-development)**
- **[Active Logic](https://activelogic.com)**

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

Unityクライアント：stream-client-unity

起動順：Reverb → Laravel → Vite → Unity

# Stream Control Backend (Laravel + Reverb)

配信ツールの運用・制御・管理を行う Laravel アプリ。
Laravel Reverb（WebSocket）で演出命令（cue）をリアルタイム配信する。

- Backend: Laravel + Reverb + (Vite/Echo)
- Client: Unity（別リポ） / Web（デバッグ用）
- Event: `cue.fired`
- Channel: `show.{showId}`（例: `show.1`）

## Repositories
- Backend（このリポ）: stream-control-backend
- Unity Client: stream-client-unity（別リポ）
- Protocol: このリポの `docs/protocol.md`（単一の仕様として管理）

---

## Requirements
- Docker Desktop
- PHP/Laravel 開発環境は Sail を使用
- Node.js（Viteビルド用）

---

## Quick Start (Local)

### 1) Setup
```bash
composer install
cp .env.example .env
./vendor/bin/sail up -d
./vendor/bin/sail artisan key:generate
./vendor/bin/sail artisan migrate
./vendor/bin/sail npm install


① 概要
UnityとLaravelを用いたリアルタイム配信支援ツールのプロトタイプです。
WebSocket通信を利用し、Laravel側から送信されたイベントをUnityで受信し、
字幕表示や効果音再生をリアルタイムに行います。

② 背景・目的
配信中のコメントや演出をリアルタイムに制御する仕組みに興味を持ち、
Webとゲームエンジンを連携したシステムの理解を目的として開発しました。

③ システム構成
[ブラウザ] → [Laravel] → [WebSocket(Reverb)] → [Unity]

・Laravel：イベント送信（cue.fired）
・WebSocket：リアルタイム配信
・Unity：受信してUI表示（TextMeshPro）＋SE再生

④ 技術スタック
・Backend：Laravel / Laravel Reverb（WebSocket）
・Frontend：Unity（C#）
・通信：WebSocket（NativeWebSocket）
・UI：TextMeshPro

⑤ 実装機能（できたこと）
・Laravelからイベント（cue.fired）を送信
・WebSocket経由でUnityへリアルタイム配信
・Unityでイベント受信
・字幕（TextMeshPro）の動的更新
・効果音の再生

⑥ 工夫した点（最重要）
・Unity側でWebSocketを常時接続し、リアルタイム性を確保
・イベント設計をシンプルにし、拡張しやすい構造にした
・TextMeshProの日本語対応としてフォントアセットをDynamic設定にした

⑦ 課題・未実装
・管理画面（UI）からの操作機能が未実装
・大量同時接続時の負荷検証が未実施
・エラーハンドリングの強化が必要
・会社PCの制約により開発継続が困難になった

⑧ 今後の改善
・配信管理画面の実装
・複数クライアント対応
・パフォーマンス改善（負荷テスト）
・イベントの種類追加（アニメーション・エフェクト）
