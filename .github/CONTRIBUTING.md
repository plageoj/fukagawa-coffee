# fukagawa-coffee への参加方法

誤字の修正や不具合の報告からでも参加できます。まずは [Issue 一覧](https://github.com/plageoj/fukagawa-coffee/issues) と [Pull Request 一覧](https://github.com/plageoj/fukagawa-coffee/pulls) で、同じ作業が進んでいないか確認してください。

## 1. Issue で作業の範囲を決める

開発タスクごとに Issue を作成します。既存の Issue に取り組む場合は、新しく作らずに「この部分を担当します」とコメントすると、作業の重複を防げます。

[New issue](https://github.com/plageoj/fukagawa-coffee/issues/new/choose) から、内容に合うテンプレートを選びます。

- **バグレポート**には「概要」と「再現手順」を書きます。期待した動作、実際の動作、ブラウザーの種類もあると再現しやすくなります。画像には顧客情報などが写らないようにしてください。
- **機能追加リクエスト**には「追加内容詳細」と「完了要件」を書きます。例えば「在庫数で絞り込めるようにする」なら、「在庫切れを選ぶと在庫数が 0 の商品だけが表示される」のように、確認できる条件を挙げます。

大きなタスクには親 Issue を作り、作業単位ごとに子 Issue（sub-issue）を追加します。

## 2. 作業ブランチを作る

[リポジトリ](https://github.com/plageoj/fukagawa-coffee) をフォークし、`main` から作業ブランチを作ります。書き込み権限のあるコラボレーターは、元のリポジトリの `main` から直接ブランチを作れます。

## 3. 変更を確認する

環境の準備や動作確認の手順は [README](../README.md) を参照してください。

- PR を送る前に `npm run lint`、`npm run test:ci`、`npm run build` がすべて成功することを確認します。
- セットアップや使い方が変わるときは、同じ PR で README なども更新します。文書だけの変更なら、プレビューで見出し、リンク先、コマンド例を確認します。

## 4. Pull Request を送る

PR は `main` 宛てに送ります。[コミットの接頭辞](../README.md#commit-prefix) は任意です。

[PR テンプレート](pull_request_template.md) の `fix #` に続けて Issue 番号を書きます。「変更内容」に何を変えたか、「レビューしてほしいポイント」に特に見てほしい点、「コメント」に確認手順と結果を書きます。未確認の項目があれば、その旨も添えてください。
