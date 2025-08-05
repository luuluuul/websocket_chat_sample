<!DOCTYPE html>
<html lang="ja">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Chat App</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-9ndCyUaIbzAi2FUVXJi0CjmCapSmO7SnpJef0486qhLnuZ2cdeRhO02iuK6FUUVM" crossorigin="anonymous">
  {{-- Vite でビルドしたCSS/JSを読み込む --}}
  @vite(['resources/js/app.js', 'resources/css/app.css'])
</head>
<body>
  {{-- ここに Vue アプリをマウント --}}
  <div id="app">
    <chat-component />
  </div>
</body>
</html>
