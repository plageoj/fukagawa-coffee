# fukagawa-coffee への参加方法

誤字の修正や不具合の報告からでも参加できます。まずは [Issue 一覧](https://github.com/plageoj/fukagawa-coffee/issues) と [Pull Request 一覧](https://github.com/plageoj/fukagawa-coffee/pulls) で、同じ作業が進んでいないか確認してください。

## 1. Issue で作業の範囲を決める

開発タスクごとに Issue を作成します。既存の Issue に取り組む場合は、新しく作らずに「この部分を担当します」とコメントすると、作業の重複を防げます。

[New issue](https://github.com/plageoj/fukagawa-coffee/issues/new/choose) から、内容に合うテンプレートを選びます。

- **バグレポート**には「概要」と「再現手順」を書きます。期待した動作、実際の動作、ブラウザーの種類もあると再現しやすくなります。画像には顧客情報などが写らないようにしてください。
- **機能追加リクエスト**には「追加内容詳細」と「完了要件」を書きます。例えば「在庫数で絞り込めるようにする」なら、「在庫切れを選ぶと在庫数が 0 の商品だけが表示される」のように、確認できる条件を挙げます。

大きなタスクは、全体の目的を親 Issue に書き、個別にレビューできる単位で子 Issue を作ります。子 Issue から親を参照し、親の本文ではチェックボックスで進捗を共有します。次の番号は例です。

```markdown
- [x] #201 在庫の絞り込み条件を決める
- [ ] #202 商品一覧に絞り込みを追加する
- [ ] #203 絞り込みのテストを書く
```

番号は実際の子 Issue の番号に置き換えてください。親を編集できない場合は、コメントで子 Issue のリンクを共有します。方針の変更や作業を中断する場合も、次の人が続けられるように Issue に経緯を残してください。

## 2. 作業ブランチを作る

初めて外部から参加する方は、[リポジトリ](https://github.com/plageoj/fukagawa-coffee) の **Fork** で自分のアカウントにコピーを作ります。次の `YOUR-USERNAME` を自分の GitHub ユーザー名に置き換え、ブランチ名も作業に合わせて変更してください。

```sh
git clone https://github.com/YOUR-USERNAME/fukagawa-coffee.git
cd fukagawa-coffee
git remote add upstream https://github.com/plageoj/fukagawa-coffee.git
git fetch upstream
git switch -c 202-stock-filter upstream/main
```

すでに書き込み権限がある外部コラボレーター（Outside collaborator）は、フォークせずに元のリポジトリをクローンし、最新の `origin/main` から作業ブランチを作ることもできます。

## 3. 変更を確認する

環境の準備は [README](../README.md) を参照してください。Node.js と npm の対応バージョンは [package.json](../package.json) の `engines` にあります。

- アプリの変更は `npm install` の後、`npm start` でローカルの Firebase エミュレーターを起動し、ブラウザーで確認します。
- コードを変更したら、別のターミナルで `npm run lint`、`npm run test:ci`、`npm run build` を実行します。
- セットアップや使い方が変わるときは、同じ PR で README なども更新します。文書だけの変更なら、プレビューで見出し、リンク先、コマンド例を確認します。

## 4. Pull Request を送る

1. 変更したファイルを `git add` で選び、`git diff --cached` で内容を確認してからコミットします。[コミットの接頭辞](../README.md#commit-prefix) は任意です。
2. `git push -u origin HEAD` で作業ブランチを送ります。GitHub で **Compare & pull request** を選び、変更先が `plageoj/fukagawa-coffee` の `main` であることを確認します。
3. [PR テンプレート](pull_request_template.md) の `fix #` に解決する Issue の番号を続けます。例えば `fix #202` と書くと、PR が `main` にマージされたときにその Issue が閉じます。作業の一部だけなら `Refs #202` のように参照だけにします。
4. 「変更内容」に何を変えたか、「レビューしてほしいポイント」に特に見てほしい点、「コメント」に確認手順と結果を書きます。未確認の項目があれば、その旨も添えてください。

レビューで修正したら、同じ作業ブランチに追加でコミットしてプッシュします。新しい PR を作る必要はありません。
