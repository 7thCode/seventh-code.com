export const links = [
  { name: 'GitHub', desc: '7thCode — コードの倉庫', url: 'https://github.com/7thCode' },
  { name: 'Zenn', desc: '7thcode — 作って、測る、記事にする', url: 'https://zenn.dev/7thcode' },
  { name: 'Tumblr「7th Code.」', desc: '@7thcode — 短い随想', url: 'https://www.tumblr.com/7thcode' },
  { name: 'Tumblr「静寂の彩」', desc: '@tumblagrams — 風景と自然の写真', url: 'https://www.tumblr.com/tumblagrams' },
  { name: 'note', desc: 'ima11jihan — メイキングと一般向け', url: 'https://note.com/ima11jihan' },
  { name: 'Instagram', desc: '@ima11jihan — 神戸・京都・大阪の建築写真', url: 'https://www.instagram.com/ima11jihan/' },
  { name: 'X', desc: '@ima11jihan', url: 'https://x.com/ima11jihan' },
  { name: 'カクヨム', desc: '小説『春日QXの義務』', url: 'https://kakuyomu.jp/works/2912051600184620924' },
  { name: 'セキュリティ侵害事例チェッカー', desc: 'breach.seventh-code.com — 手法からCVE・CVSS・KEVを引く記録', url: 'https://breach.seventh-code.com/' },
  { name: 'YouTube「VOXI Lab X」', desc: 'ソフトウェア業界の最新トピックをエンジニア視点で解説', url: 'https://www.youtube.com/channel/UC19nzaHGvHdH1A3ynw3nUxg' },
];

export const articles = [
  {
    group: 'Assistant連載',
    items: [
      { title: '実験だったLLMルーターを、毎日使うアプリにした（1）—— Assistantという製品', url: 'https://zenn.dev/7thcode/articles/bb70d67a898a92', source: 'Zenn' },
      { title: '（2）—— 判定は二段構えにする', url: 'https://zenn.dev/7thcode/articles/fe0b6f362c995c', source: 'Zenn' },
      { title: '（3）—— 測ったら全部クラウドに逃げた', url: 'https://zenn.dev/7thcode/articles/c5ac169d49e730', source: 'Zenn' },
      { title: '（4）—— 判定役は、大きさより性格で選ぶ', url: 'https://zenn.dev/7thcode/articles/0484db93a728bb', source: 'Zenn' },
    ],
  },
  {
    group: '作って、測る',
    items: [
      { title: '辞書を持たない形態素解析を測る', url: 'https://zenn.dev/7thcode/articles/695fb44f4e25af', source: 'Zenn' },
      { title: '純正現像に寸分違わず合わせる', url: 'https://zenn.dev/7thcode/articles/b1224102516a5d', source: 'Zenn' },
      { title: '自分の建築写真3枚と自分の曲で、半日で冬のMVを作って応募した', url: 'https://note.com/ima11jihan/n/n9aa377100467', source: 'note' },
    ],
  },
  {
    group: '随想',
    items: [
      { title: 'GitHubにプロンプトを置く時代', url: 'https://www.tumblr.com/7thcode/836027529376743424/github%E3%81%AB%E3%83%97%E3%83%AD%E3%83%B3%E3%83%97%E3%83%88%E3%82%92%E7%BD%AE%E3%81%8F%E6%99%82%E4%BB%A3', source: 'Tumblr' },
      { title: '戦前回帰の兆候が見えない', url: 'https://www.tumblr.com/7thcode/836040738870558720', source: 'Tumblr' },
      { title: '知能爆発より、トークンの置き場所', url: 'https://www.tumblr.com/7thcode/836206004977942528/%E7%9F%A5%E8%83%BD%E7%88%86%E7%99%BA%E3%82%88%E3%82%8A%E3%83%88%E3%83%BC%E3%82%AF%E3%83%B3%E3%81%AE%E7%BD%AE%E3%81%8D%E5%A0%B4%E6%89%80', source: 'Tumblr' },
    ],
  },
];

export const projects = [
  { name: 'mdview', desc: 'Markdownビューア。', url: 'https://7thcode.github.io/mdview/' },
  { name: 'x3tif', desc: 'Sigma X3F RAWを16bit TIFFへ変換する。純正現像への画素単位一致を目指す。', url: 'https://7thcode.github.io/x3tif/' },
  { name: 'morpho', desc: 'Go製・依存ゼロの日本語形態素解析。文字種境界とHMM。', url: 'https://7thcode.github.io/Morpho/' },
  { name: 'Assistant', desc: 'ローカルLLMとクラウドを振り分ける、毎日使うLLMルーター。', url: 'https://7thcode.github.io/Assistant/' },
  { name: 'hugging-loader', desc: 'Hugging FaceからGGUFモデルを探してダウンロードする、llama.cpp向けのデスクトップアプリ。', url: 'https://7thcode.github.io/hugging-loader/' },
];
