/*
 * サイトの設定（ここだけ書き換えれば、ページの HTML を触らずに反映されます）
 *
 * endpoint : 訪問カウンタの送り先。gas/Code.gs を Google Apps Script に貼り付けて
 *            「ウェブアプリ」としてデプロイしたときの URL（https://script.google.com/macros/s/……/exec）。
 *            空のままだと、カウンタは表示されません。
 * lancers  : ランサーズのプロフィールの URL（お問い合わせの送り先。「相談する」ボタンがあるページ）
 * packages : ツールごとのランサーズのパッケージの URL。入れたツールは、そのパッケージのページを開きます。
 *            空のツールは、プロフィールのページを開き、「ランサーズで依頼する」ボタンは出しません。
 * prices   : ボタンに出す「ベーシックの金額〜」。ランサーズの金額を変えたら、ここも合わせて直します。
 * downloads: 体験版アプリのダウンロード先（GitHub の Releases など）。空のものは「準備中」と表示します。
 */
window.SITE_CONFIG = {
  endpoint: "",
  lancers: "https://www.lancers.jp/profile/kingofchicken80",
  packages: {
    SalesReport: "https://www.lancers.jp/menu/detail/1361207",
    InventoryManager: "https://www.lancers.jp/menu/detail/1361215",
    BookingApp: "https://www.lancers.jp/menu/detail/1361224",
    ShipConv: "https://www.lancers.jp/menu/detail/1361246",
    BerthBooking: "https://www.lancers.jp/menu/detail/1361253",
    BarcodeCheck: "https://www.lancers.jp/menu/detail/1361275",
    CO2Report: "https://www.lancers.jp/menu/detail/1361270",
    CareReport: "https://www.lancers.jp/menu/detail/1361272",
    InspectionLedger: "https://www.lancers.jp/menu/detail/1361274"
  },
  prices: {
    SalesReport: "15,000円〜",
    InventoryManager: "35,000円〜",
    BookingApp: "50,000円〜",
    ShipConv: "20,000円〜",
    BerthBooking: "80,000円〜",
    BarcodeCheck: "45,000円〜",
    CO2Report: "20,000円〜",
    CareReport: "30,000円〜",
    InspectionLedger: "50,000円〜"
  },
  downloads: {
    SalesReport: "https://github.com/RyuKuruWorks/ryukuruworks-apps/releases/download/excel-report/SalesReport.zip",
    InventoryManager: "",
    BookingApp: "https://github.com/RyuKuruWorks/ryukuruworks-apps/releases/download/booking/BookingApp.zip",
    ShipConv: "https://github.com/RyuKuruWorks/ryukuruworks-apps/releases/download/shipping-csv/ShipConv.zip",
    BerthBooking: "",
    CO2Report: "",
    CareReport: "",
    InspectionLedger: "",
    BarcodeCheck: "https://github.com/RyuKuruWorks/ryukuruworks-apps/releases/download/barcode-check/BarcodeCheck.zip"
  }
};
