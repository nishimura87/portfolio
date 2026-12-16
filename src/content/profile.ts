// サイトに載せる文章とデータはすべてここにまとめる。
// 文言を直すときは、このファイルだけを編集すればよい。

export type Status = "稼働中" | "開発中" | "試作" | "運用中" | "停止中" | "途中";

export const profile = {
  nameEn: "Kenya Nishimura",
  role: "整備士 × システムエンジニア",
  tagline: "整備する手で、コードも書く。",
  intro:
    "バイク屋の整備と車体・部品のネット販売、そして業務アプリ・Webシステムの設計から運用まで。どちらも本業として担当しています。店の現場で見つけた課題を自分でシステムにして、また店で使う。その行き来が、いちばんの強みです。",
  now: ["バイクの整備・車体の仕入れと販売", "販売管理システム stokora の運用", "整備記録アプリ Motocord の開発"],
  github: "https://github.com/nishimura87",
  instagram: "https://www.instagram.com/want2moto/", // バイクの投稿
  // お問い合わせフォームの送信キー（https://web3forms.com で発行。公開されてよいキー）。空のあいだは「準備中」と表示
  web3formsKey: "7dedf0d7-9210-4c6b-b118-482ac9093f43",
};

// ヒーローの「諸元表」。バイクのカタログの仕様表になぞらえた自己紹介
export const specSheet: [string, string][] = [
  ["型式", "整備士、システムエンジニア"],
  ["製造", "1995年・山口県"],
  ["主な装備", "Laravel / PHP / Next.js / TypeScript / Swift"],
  ["稼働場所", "バイク屋（整備・販売）＋ システム開発"],
  ["前歴", "設備の電気設計（自動車業界）"],
  ["資格", "整備士（2026年取得）"],
  ["趣味", "バイク、キャンプ、ランニング、ゲーム、バンド"],
];

export const strengths = [
  {
    title: "設計から運用まで、一人でやりきる",
    body: "要件の整理、ER図とデータ設計、実装、自動テストとデプロイ、サーバーの運用とバックアップまで。stokoraはその全部を一人で担当しています。",
  },
  {
    title: "守りまで考えて作る",
    body: "全テーブルに行レベルセキュリティ、二段階認証の必須化、秘密情報はリポジトリに入れない。小さなお店のシステムでも、守る設計から始めます。",
  },
  {
    title: "現場のデータを、経営の判断材料に",
    body: "バイク屋で「この部品はどの車体から出て、いくらで売れたか」を知りたくて、販売管理システムを作りました。日々の取引をデータとして積み上げ、人の経験と勘にあったノウハウを、誰でも見られる形にする。仕入れや値付けの判断を、数字で支えるのが狙いです。",
  },
  {
    title: "Webから iOS、3D、インフラまで",
    body: "Laravel と PHP で業務アプリを、Next.js でWebを、Swift でiPhoneアプリを、Three.js で3Dを。必要になった技術はその都度身につけてきました。",
  },
];

export type Step = { name: string; what: string; proof: string };

export type Work = {
  slug: string;
  name: string;
  kind: string;
  status: Status;
  symptom: string; // 作業票の「症状」= 解きたかった課題
  summary: string;
  stack: string[];
  role: string;
  image?: string;
  link?: { label: string; href: string };
  features: string[];
  steps?: Step[];
  notes?: string[];
};

export const works: Work[] = [
  {
    slug: "stokora",
    name: "stokora",
    kind: "販売管理システム",
    status: "稼働中",
    symptom: "どの部品が、どの車体から出て、いくらで売れたのかが、すぐに分からない",
    summary:
      "バイクの部品の在庫から販売までを、元の車体と結びつけて記録するシステムです。車体の仕入れ総額と、部品ごとの利益を自動で計算し、車体ごとの成績や月ごとの売上をグラフで見られます。",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Recharts", "Tailwind CSS", "GitHub Actions", "Caddy"],
    role: "要件定義・設計・実装・テスト・インフラ構築・運用（一人で担当）",
    features: [
      "部品の在庫を「在庫中 → 出品中 → 売却済み」で管理",
      "解体した部品を元の車体と結びつけて登録",
      "車体価格・税・手数料・送料から仕入れ総額を自動計算",
      "販売価格・送料・手数料・原価から利益を自動計算",
      "車体ごとの成績、月ごとの売上をグラフで表示し、CSVで書き出し",
    ],
    steps: [
      { name: "要件", what: "現場で「見たい」ことを洗い出す", proof: "部品・車体・利益の結び方を整理" },
      { name: "設計", what: "ER図とデータ設計", proof: "マイグレーション21本" },
      { name: "実装", what: "Next.js + TypeScript + Supabase", proof: "コミット100件以上" },
      { name: "品質", what: "lintと型チェックを毎回自動で", proof: "GitHub Actions" },
      { name: "セキュリティ", what: "行レベルセキュリティ、二段階認証の必須化", proof: "元に戻すSQLも用意" },
      { name: "リリース", what: "pushでビルドし、サーバーへ切り替え", proof: "リリースはコミットごとに保存" },
      { name: "運用", what: "HTTPS、常駐、バックアップ", proof: "権限を絞った実行ユーザー" },
    ],
    notes: [
      "社内で使うシステムのため、ソースコードと画面は公開していません。",
      "セキュリティは、毎週AIに関連ニュースを集めさせ、自分の構成に関係するものだけ対応を決めています。",
    ],
  },
  {
    slug: "motocord",
    name: "Motocord",
    kind: "iPhoneアプリ",
    status: "開発中",
    symptom: "オイル交換や車検の時期を、気づいたら過ぎている",
    summary:
      "バイクの整備記録と、次の整備・書類の期限を管理するiPhoneアプリです。走行距離と期間のどちらか早いほうで次回の整備を計算し、期限が近づくと通知します。",
    stack: ["Swift", "SwiftUI", "SwiftData", "WidgetKit", "App Intents", "XcodeGen"],
    role: "仕様策定・データ設計・実装・テスト（一人で担当）",
    features: [
      "車両、走行距離、整備記録、給油記録と燃費の管理",
      "標準の整備項目21個と、自分で作れる整備項目",
      "距離と期間から次回の整備を計算し、「次回の整備」一覧に表示",
      "車検・自賠責・任意保険・軽自動車税の期限と通知",
      "ウィジェットと Siri・ショートカットから走行距離をすぐ入力",
    ],
    notes: ["仕様書とデータ設計書を先に書いてから実装しています。単体テスト30件。", "iCloud同期とApp Storeでの公開はこれからです。"],
  },
  {
    slug: "tank-designer",
    name: "Tank Designer",
    kind: "3Dシミュレーター",
    status: "試作",
    symptom: "タンクの塗装を、塗る前に立体で確かめたい",
    summary:
      "バイクのタンクを3Dで表示し、ベースカラー、ストライプなどの模様、ロゴ、メタリックやクリアの質感を変えながら、仕上がりを確かめられるシミュレーターです。",
    stack: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Zustand", "Tailwind CSS"],
    role: "企画・実装（一人で担当）",
    features: [
      "カラーピッカーでベースカラーを変更",
      "ストライプやフレームなどの模様、ロゴを配置",
      "メタリック、粗さ、クリアコートの調整",
      "昼・夜・室内の照明切り替えと、マウスでの回転・拡大",
    ],
  },
  {
    slug: "motopaddock",
    name: "motopaddock",
    kind: "バイク屋のWebサイト",
    status: "稼働中",
    symptom: "ネット販売が中心になったお店のことを、お客さんに正しく届けたい",
    summary:
      "有限会社モトパドックのホームページを、デザインから公開まで担当しました。販売先のメルカリShopsへの案内、ご購入の流れ、よくある質問、会社概要をまとめた、ゲーム画面風のサイトです。サーバー側の処理を持たない静的サイトにして、Cloudflare Workers の無料プランで公開しています。",
    stack: ["Astro", "Cloudflare Workers"],
    role: "デザイン・実装・デプロイ・運用（一人で担当）",
    image: "/works/motopaddock-home.jpg",
    link: { label: "サイトを見る", href: "https://motopaddock.jp/" },
    features: [
      "メルカリShopsの出品一覧への案内",
      "ご購入の流れ、よくある質問、会社概要の掲載",
      "お問い合わせは Instagram のDM、商品の質問はメルカリShopsへ案内",
      "文言や販売先を1つのファイルで更新できる構成",
      "スマートフォン対応",
    ],
  },
];

export const skills: { area: string; items: { name: string; where: string }[] }[] = [
  {
    area: "バックエンド・データベース",
    items: [
      { name: "Laravel / PHP", where: "実務（業務アプリ）、Marke" },
      { name: "Supabase / PostgreSQL", where: "stokora（行レベルセキュリティ、二段階認証）" },
      { name: "MySQL", where: "実務、Marke" },
      { name: "Firebase", where: "firebasepj" },
    ],
  },
  {
    area: "フロントエンド",
    items: [
      { name: "Next.js / React / TypeScript", where: "stokora、Tank Designer、このサイト" },
      { name: "Vue / Nuxt", where: "実務、firebasepj" },
      { name: "Tailwind CSS", where: "stokora、Tank Designer、このサイト" },
      { name: "Astro", where: "motopaddock" },
      { name: "Three.js（React Three Fiber）", where: "Tank Designer" },
    ],
  },
  {
    area: "モバイル",
    items: [{ name: "Swift / SwiftUI / SwiftData", where: "Motocord（ウィジェット、Siri、通知、単体テスト）" }],
  },
  {
    area: "インフラ・運用",
    items: [
      { name: "VPS / Caddy / systemd", where: "stokora の本番環境" },
      { name: "GitHub Actions", where: "stokora の自動デプロイ、このサイト" },
      { name: "Cloudflare Workers", where: "motopaddock" },
      { name: "AWS / Docker / Fly.io", where: "Marke、TimeSense" },
    ],
  },
  {
    area: "仕事の道具",
    items: [
      { name: "Claude Code（AI）", where: "開発、調べもの、店の売上集計の自動化" },
      { name: "Git / GitHub / Jira / Slack", where: "実務" },
      { name: "Figma", where: "実務、Marke の画面設計" },
    ],
  },
];

// ヒーロー直下の「二つの仕事場」。どちらも本業として並べる
export const dualWork = {
  label: "Two Workplaces",
  title: "整備士と、システムエンジニア。どちらも本業です",
  sides: [
    {
      tag: "GARAGE",
      name: "バイク屋",
      body: "認証工場の整備士として点検・整備を行い、車体の仕入れ、解体、出品、ネット販売までを担当しています。",
      items: ["整備・点検", "車体の仕入れと解体", "ネット販売と在庫管理"],
    },
    {
      tag: "CODE",
      name: "システム開発",
      body: "要件定義から設計、実装、サーバー運用まで、一人で通して担当しています。作るのは、店と自分が使うものが中心です。",
      items: ["販売管理 stokora", "整備記録アプリ Motocord", "店のWebサイト"],
    },
  ],
  bridge: "現場で困ったことを、コードで解く。コードで作ったものを、現場で試す。",
};

export const garage = {
  title: "手を動かす現場は、バイク屋です",
  body: [
    "家族で営むバイク屋で働いています。いまはバイクの車体・部品のネット販売が中心で、中国運輸局長の認証工場として整備もしています。タンクの塗装の仕上がりを3Dで試せる Tank Designer も作りました。",
    "バイクを整備する手と、コードを書く手は同じです。現場で「これが見たい」と思ったことが、そのまま次に作るものになります。",
  ],
  jobs: ["整備・点検", "車体の仕入れと解体", "車体・部品の出品とネット販売", "在庫と売上の管理", "業務改善（店のシステムづくり）", "システムの運用保守"],
};

export const person = [
  {
    title: "数字を見るまで、首を縦に振れない",
    body: "「この型は絶対に売れる」と言われても、頭の中で小さな自分が腕を組んで「本当に？」と言い出します。勘を軽く見ているわけではなく、確かめたいだけ。販売管理システムを作った理由も、突き詰めるとこれです。",
  },
  {
    title: "AIは、同僚として使う",
    body: "Claude Code で秘書・リサーチ・開発の役割を分けた「仮想組織」を作り、タスクやメモを管理しています。店の月次売上の集計や、セキュリティ情報の収集もAIに任せ、判断は自分でします。",
  },
  {
    title: "学ぶことを止めない",
    body: "電気設計からスクールでWebに転身し、Laravel と PHP で業務アプリを長く作ってきました。その後も Next.js、Supabase、Swift と、作りたいものに合わせて覚えてきました。2026年には整備士の資格も取りました。新しい技術の話題も、毎週追いかけています。",
  },
  {
    title: "休みの日は",
    body: "バイクに乗って、キャンプに行って、ランニングをして、ゲームをしています。バンド活動もしています。",
  },
];

// 人柄の節の写真
export const pet = {
  photo: "/about/dog.jpg",
  alt: "ベッドの上でひっくり返って口を開けて眠るチワワ",
  caption: "うちのメガチワワ。いつもひっくり返って、おおいびきです。",
};

export const career = [
  { title: "高専", body: "制御情報工学を専攻" },
  { title: "設備メーカー", body: "自動車業界向けの工作機械の電気設計を担当" },
  { title: "スクール", body: "COACHTECHでWeb開発を基礎から学び、エンジニアに転身" },
  { title: "フリーランス", body: "Webサイト・Webアプリの制作" },
  { title: "自社開発企業", body: "運用・保守・設計・実装・ディレクションを担当" },
  { title: "いま", body: "実家のバイク屋の整備士と、システムエンジニアの二刀流。2026年に整備士の資格を取得" },
];


// バイク歴。古い順に並べる。写真は public/bikes/ に置き、photo に "/bikes/ファイル名.jpg" を書く
// 年齢で書けば、年は生まれ年から計算して表示する（誕生日の前後で1年ずれることがある）。年齢は表示しない
// sample: true の行は見本。開発中（npm run dev）だけ表示され、公開するビルドには出ない
export const birthYear = 1995; // 2026年12月時点で31歳

export type Bike = {
  ageFrom?: number; // 乗り始めた年齢（年の計算だけに使い、表示はしない）
  ageTo?: number; // 手放した年齢。いま乗っているなら書かない
  maker: string;
  model: string;
  cc?: number;
  current?: boolean; // いま乗っている
  photo?: string;
  photoPosition?: string; // 写真の見せる位置（縦長の写真で下を見せたいときなど。例: "center 75%"）
  memo?: string; // ひと言（なくてもよい）
  sample?: boolean;
};

export const bikes: Bike[] = [
  { ageFrom: 17, ageTo: 19, maker: "ホンダ", model: "CD50", cc: 50, photo: "/bikes/cd50.jpg", memo: "初めて乗ったバイク。ボアアップしてもらい、この車両でバイクのことを覚えました。" },
  { ageFrom: 17, ageTo: 19, maker: "ヤマハ", model: "SR400", cc: 400, photo: "/bikes/sr400.jpg", memo: "写真ではもう原型がありませんが、うちに来たときは、ノーマルのような、ノーマルでないような状態でした。エンジンを手で一生懸命磨いたのを覚えています。この車両で、いろいろなカスタムを楽しみました。" },
  { ageFrom: 17, ageTo: 19, maker: "ホンダ", model: "モンキー", cc: 50, photo: "/bikes/monkey50.jpg", memo: "近場の移動用に。この車両もいろいろいじって、カスタムを覚えました。" },
  { ageFrom: 20, ageTo: 20, maker: "ヤマハ", model: "サンダーエース（YZF1000R）", cc: 1000, photo: "/bikes/thunderace.jpg", memo: "ずっと調子が悪かった記憶があります（笑）。特に低速がダメで、キャブを何度も調整しましたが、結局原因が分からないまま手放しました。それでもスロットルワークでなんとか走れたので、写真はそのまま角島まで行ったときのものです。" },
  { ageFrom: 21, ageTo: 21, maker: "ホンダ", model: "スティード400", cc: 400, photo: "/bikes/steed400.jpg", memo: "初めて乗ったアメリカン。トリプルツリーとロングフォークの運転は、慣れるまで時間がかかりました。コフィンタンクは、かなりこだわって塗装しました。学生時代に、この車両で友人と九州を一周した、思い出深い一台です。" },
  { ageFrom: 22, ageTo: 22, maker: "ホンダ", model: "CBR954RR", cc: 954, photo: "/bikes/cbr954rr.jpg", memo: "あの4気筒と大排気量の爆発的なパワーに、もう一度乗りたくて買った一台。下手くそはやっぱり転ぶもので、大けがをしたのも今では良い思い出です。その後に塗装して、写真の仕上がりになりました。今見ても、けっこういけてると思います。" },
  { ageFrom: 23, ageTo: 25, maker: "ヤマハ", model: "SR500", cc: 500, photo: "/bikes/sr500.jpg", memo: "関東に住んでいたころ、帰省したときの楽しみに乗っていました。SRは何度でも欲しくなるバイク。もう一度乗りたい…。" },
  { ageFrom: 29, ageTo: 30, maker: "ホンダ", model: "レブル250", cc: 250, photo: "/bikes/rebel250.jpg", memo: "地元に帰ってから、久しぶりに乗ったバイク。ほぼ純正の状態で届き、その日のうちにバラバラにして、日に日に写真の姿になっていきました。250ccのチョッパーって、なんだかちょうどいいんです。" },
  { ageFrom: 30, ageTo: 31, maker: "トライアンフ", model: "ボンネビル T100", cc: 790, photo: "/bikes/t100.jpg", photoPosition: "center 75%", memo: "厳密には私のバイクではないのですが、よくツーリングに出かけました。だいぶ大人な車両です。パワーもあるし、なんといってもシートが疲れない。ロングツーリングも楽しめて、いろいろな所に行きました。" },
];

// 年齢から「2012 – 2014」の表示を作る（年齢そのものはサイトに出さない）。年齢がなければ空
export function bikePeriod(b: Bike) {
  if (b.ageFrom === undefined) return "";
  const from = birthYear + b.ageFrom;
  if (b.ageTo === b.ageFrom) return String(from);
  const to = b.ageTo === undefined ? "" : String(birthYear + b.ageTo);
  return `${from} – ${to}`.trim();
}

// バイク歴の最後に添える一文
export const bikesNote = "ほかにも何台か乗ってきましたが、写真が残っていないので割愛しています。";

// 公開するバイク歴（開発中は見本も含める）
export function visibleBikes() {
  return process.env.NODE_ENV === "development" ? bikes : bikes.filter((b) => !b.sample);
}
