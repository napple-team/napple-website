# Napple Website

[https://napple.team/](https://napple.team/)

Astro と Bootstrap 5 で構築した静的サイトです。

## 開発

Node.js 24 系の最新版と npm を使用します。

```sh
npm ci
npm run dev
```

[開発サーバー](http://localhost:4321/)で変更を確認できます。

- ページとメンバー情報　`src/pages/index.astro`
- サイト情報と作品一覧　`src/site.json`
- スタイル　`src/styles/site.css`
- 公開画像　`public/assets/img/`

## ビルド

```sh
npm run build
npm run preview
```

公開用の `docs/` はビルド時に再生成されます。画像や CNAME の変更は `public/` に反映してください。

## Docker

- 開発サーバー　`make dev`
- 静的ファイルの生成　`make build`
- [ローカル nginx](http://localhost:8080/) での確認　`make local`

### For production

以下は Production 環境上で動かすためのコマンドです。実行には `docker-compose.production.yml` が必要になります。

```
make up
```
```
make down
```

## License

[MIT License](LICENSE)


## Author

* windyakin ([@MITLicense](https://twitter.com/MITLicense))
