/*
 * サイトの設定ファイル
 * ----------------------------------------------------------------
 * ・体験版の zip（exe・README.md・README.pdf 入り）を配布用リポジトリ（ryukuruworks-apps）の
 *   Releases に置いたら、その製品の file に zip のファイル名を入れてください。
 *   空のままだと「準備中」と表示されます。
 * ・tag と file は、GitHub Actions のワークフローの PRODUCT_TAG・ZIP_NAME と必ず同じにします。
 * ・スクリーンショットは images/ に置き、image にパスを入れます。
 *   画像がないときは、製品名の入った仮の枠が表示されます。
 */
window.SITE_CONFIG = {
  // 配布用リポジトリのダウンロード先（末尾の / まで）。
  // 製品ごとに固定のタグ（tag）でリリースを作り、
  // downloadBase + tag + "/" + file のURLでダウンロードします。
  downloadBase: "https://github.com/RyuKuruWorks/ryukuruworks-apps/releases/download/",
  // 配布ページ（GitHub）への案内。空のままだと表示しません。
  // 今はサイトで出していない製品の zip も並ぶので、出す製品がそろうまで空にしておく。
  releasesPage: "",

  // ランサーズのプロフィールのURL（例："https://www.lancers.jp/profile/xxxxx"）
  // 空のままだと「ランサーズで RyuKuruWorks を検索」の案内になります。
  lancersUrl: "",

  hours: "週10時間ほど（平日夜・土日）",

  // Cloudflare Web Analytics のトークン（Cloudflare の画面に表示される
  // data-cf-beacon='{"token": "ここの英数字"}' の部分）。空のままだと計測しません。
  cfAnalyticsToken: "ae1cb3493707416baab3993deef517a6",

  // ダウンロード前のアンケート（業種・目的のみ。どちらも任意）。回答は Google フォームに送ります。
  // お名前・会社名・メールアドレスは集めない（ランサーズの外で連絡先を集めないため）。
  // action と entries を入れるまでは、アンケートを出さずにそのままダウンロードします。
  leadForm: {
    // 例："https://docs.google.com/forms/d/e/1FAIpQL.../formResponse"
    action: "https://docs.google.com/forms/d/e/1FAIpQLSdqhNDXpPYA8Ezj4YnDX5SnghAA312nlOb-6x7qXd19YnhPZA/formResponse",
    // Google フォームの各質問の番号（例："entry.123456789"）
    entries: {
      product:  "entry.1662344731",   // 製品名（自動で入ります）
      industry: "entry.1022805149",   // 業種
      purpose:  "entry.1770697299",   // 目的
      // 準備中の製品の「体験版をリクエスト」で出す自由記述（任意）。
      // Google フォームに段落の質問「ご要望」を足し、その entry 番号を入れると欄が出ます。空なら欄を出しません。
      wish:     ""
    },
    // 「体験版をリクエスト」の目的の選択肢（製品名は「【リクエスト】製品名」として送ります）
    requestPurposes: ["自社の業務で試したい", "ご依頼・ご購入を検討中", "参考・勉強のため", "その他"],
    industries: ["製造業", "物流・倉庫", "運送", "小売・EC", "介護・福祉", "ビル管理・設備", "サービス業", "その他"],
    purposes: ["業務で使えるか試したい", "ご依頼・ご購入を検討中", "参考・勉強のため", "その他"]
  },

  categories: [
    { id: "tools",  name: "業務ツール" },
    { id: "logi",   name: "物流" },
    { id: "report", name: "法対応・報告" },
    { id: "care",   name: "介護" },
    { id: "inspect", name: "点検台帳" }
  ],

  products: [
    {
      id: "excel-report",
      name: "売上ファイル集計レポート自動化ツール",
      categories: ["tools"],
      tech: ["Python", "pandas", "openpyxl"],
      summary: "店舗ごとに形式がバラバラな売上のCSV・Excelをフォルダごと読み込み、月別・店舗別・商品別の集計とグラフ入りのExcelレポートを1クリックで作ります。",
      points: ["列名や文字コードの違いを自動で吸収", "読めなかった行は理由をレポートに記録"],
      packages: ["Excel・CSV集計の自動化"],
      tag: "excel-report",
      file: "SalesReport.zip",
      image: ""          // 例：images/excel-report.png
    },
    {
      id: "inventory",
      name: "在庫・備品管理アプリ（ピッキング機能つき）",
      categories: ["tools", "logi"],
      tech: ["C#", "WPF", ".NET", "MVVM"],
      summary: "Excelの在庫表を置き換えるWindowsアプリです。入庫・出庫・棚卸しの記録、発注点の確認、CSV出力に加え、注文CSVから保管場所の順に並べたピッキングリストを作れます。",
      points: ["在庫の増減はすべて履歴に残る", "在庫を超える出庫を防止"],
      packages: ["在庫・備品管理アプリ", "ロケーション在庫・ピッキング"],
      tag: "inventory",
      file: "",          // Releases に置いたら "InventoryManager.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "booking",
      name: "予約受付Webアプリ",
      categories: ["tools"],
      tech: ["Python", "FastAPI", "SQLAlchemy"],
      summary: "小規模な教室やサロン向けの予約システムです。営業時間・定休日・既存の予約から空き枠だけを表示し、予約番号での確認・キャンセルと管理画面での一覧ができます。",
      points: ["二重予約を防止", "お客様向け画面と管理画面"],
      packages: ["予約受付Webシステム"],
      tag: "booking",
      file: "",          // Releases に置いたら "BookingApp.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "shipping-csv",
      name: "注文CSV→送り状CSV変換ツール",
      categories: ["logi"],
      tech: ["Python"],
      summary: "複数のECモールや取引先から届く注文CSVをまとめて読み込み、送り状発行システムに取り込むCSVとピッキング集計を一度に作ります。",
      points: ["郵便番号・電話番号の表記ゆれを修正", "問題のある注文は「要確認」一覧へ", "同じお届け先の注文を同梱候補としてお知らせ"],
      packages: ["注文CSV→送り状CSV変換"],
      tag: "shipping-csv",
      file: "ShipConv.zip",
      image: ""
    },
    {
      id: "berth-booking",
      name: "バース予約・受付ボード（荷待ち時間の報告機能つき）",
      categories: ["logi", "report"],
      tech: ["Python", "FastAPI", "SQLAlchemy"],
      summary: "運送会社がスマホから到着時刻を予約し、空いているバースを自動で割り当てます。受付ボードで到着・作業開始・完了を記録し、荷待ち時間・荷役時間の報告用CSVを出力します。",
      points: ["予約時刻より早く着いた分は荷待ちに数えない", "月別平均・1台ごとの明細・荷主別・運送会社別のCSV", "時刻の修正や除外は理由つきで記録"],
      packages: ["バース予約・受付ボード", "荷待ち時間の記録・報告（物流効率化法 対応）"],
      tag: "berth-booking",
      file: "",          // Releases に置いたら "BerthBooking.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "co2",
      name: "CO2排出量（Scope1・Scope2）計算ツール",
      categories: ["report"],
      tech: ["Python", "pandas", "openpyxl"],
      summary: "電気・ガス・燃料の毎月の使用量からCO2排出量を計算し、年度別・拠点別・月別の集計と取引先に出す表をExcelにまとめます。",
      points: ["電力会社・料金メニューごとの係数を使い分け", "使った係数と出典を1行ずつ明細に残す", "知らない燃料や単位の誤りは「確認事項」に一覧"],
      packages: ["CO2排出量（Scope1・2）計算"],
      note: "画面の数値はサンプルです。",
      tag: "co2",
      file: "",          // Releases に置いたら "CO2Report.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "care-report",
      name: "生産性向上推進体制加算 効果データ集計ツール",
      categories: ["care", "report"],
      tech: ["Python", "pandas", "openpyxl"],
      summary: "利用者満足度・業務時間・年休・心理的負担・タイムスタディの数字をExcelのひな形に入れるだけで、導入前後の比較と成果の確認の目安、タイムスタディのグラフを作ります。",
      points: ["利用者・職員はIDで扱う", "インターネットに接続しない作り", "除外するときは理由が必須"],
      packages: ["生産性向上推進体制加算 効果データ集計"],
      note: "画面の数値はサンプルです。加算の届出・報告の代行や、算定できるかどうかの判断は行いません。",
      tag: "care-report",
      file: "",          // Releases に置いたら "CareReport.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "inspection-ledger",
      name: "設備点検台帳・車両台帳（スマホのブラウザで入力）",
      categories: ["inspect"],
      tech: ["Python", "FastAPI", "SQLAlchemy", "Jinja2"],
      summary: "設備や車両に貼ったQRコードを読み、スマホのブラウザで良否・数値・写真を入力するだけ。事務所のPCで点検の期限・不具合・お客様ごとの写真入り報告書（Excel）を管理できます。",
      points: ["スマホのアプリのインストールは不要", "「否」や基準外の数値は不具合として自動登録", "職員ごとのログインと権限"],
      packages: ["設備点検台帳", "車両台帳・点検管理"],
      tag: "inspection-ledger",
      file: "",          // Releases に置いたら "InspectionLedger.zip" にする（Releases に置き済み）
      image: ""
    },
    {
      id: "barcode-check",
      name: "バーコード照合検品",
      categories: ["logi"],
      tech: ["Python", "FastAPI"],
      summary: "入荷予定・出荷指示のCSVを取り込み、商品のバーコードを読むだけで「予定どおり・多い・予定にない」をその場で色と音で知らせます。差異と検品の記録はExcelにまとめられます。",
      points: ["キーボード入力型のハンディスキャナをそのまま使える", "ケースのバーコードは入数の分だけ数える", "検品の端末はブラウザ（アプリのインストール不要）"],
      packages: ["バーコード照合検品"],
      tag: "barcode-check",
      file: "",          // Releases に置いたら "BarcodeCheck.zip" にする（Releases に置き済み）
      image: ""
    }
  ]
};
