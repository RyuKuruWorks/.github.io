(function () {
  "use strict";

  var cfg = window.SITE_CONFIG || { products: [], categories: [] };
  /* ---------- アクセス解析（Cloudflare Web Analytics・Cookieなし） ---------- */
  if (cfg.cfAnalyticsToken) {
    var beacon = document.createElement("script");
    beacon.defer = true;
    beacon.src = "https://static.cloudflareinsights.com/beacon.min.js";
    beacon.setAttribute("data-cf-beacon", JSON.stringify({ token: cfg.cfAnalyticsToken }));
    document.head.appendChild(beacon);
  }

  var catNames = {};
  (cfg.categories || []).forEach(function (c) { catNames[c.id] = c.name; });

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === "text") node.textContent = attrs[k];
        else if (k === "className") node.className = attrs[k];
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (ch) { if (ch) node.appendChild(ch); });
    return node;
  }

  /* ---------- ダウンロード前のアンケート（任意） ---------- */
  var lead = cfg.leadForm || {};
  var leadEntries = lead.entries || {};
  var leadDialog = document.getElementById("lead-dialog");
  var leadForm = document.getElementById("lead-form");
  var leadTarget = { product: "", url: "" };

  function leadEnabled() {
    return !!(lead.action && leadDialog && typeof leadDialog.showModal === "function");
  }

  function fillOptions(select, list) {
    select.appendChild(el("option", { value: "", text: "選択してください" }));
    (list || []).forEach(function (t) { select.appendChild(el("option", { value: t, text: t })); });
  }
  if (leadForm) {
    fillOptions(leadForm.elements.industry, lead.industries);
    fillOptions(leadForm.elements.purpose, lead.purposes);
  }

  function openLead(p, url) {
    leadTarget.product = p.name;
    leadTarget.url = url;
    document.getElementById("lead-product").textContent = p.name;
    leadDialog.showModal();
  }

  function startDownload() {
    leadDialog.close();
    window.location.href = leadTarget.url;
  }

  function sendLead() {
    var data = new FormData();
    var any = false;
    if (leadEntries.product) data.append(leadEntries.product, leadTarget.product);
    ["industry", "purpose"].forEach(function (k) {
      var v = (leadForm.elements[k].value || "").trim();
      if (v && leadEntries[k]) { data.append(leadEntries[k], v); any = true; }
    });
    if (!any) return Promise.resolve();
    // Google フォームは別のサイトなので、結果は読めない（no-cors）。待ちすぎないよう 2 秒で打ち切る。
    var post = fetch(lead.action, { method: "POST", mode: "no-cors", body: data }).catch(function () {});
    var timeout = new Promise(function (r) { setTimeout(r, 2000); });
    return Promise.race([post, timeout]);
  }

  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("lead-submit");
      btn.disabled = true;
      btn.textContent = "送信中…";
      sendLead().then(function () {
        btn.disabled = false;
        btn.textContent = "送信してダウンロード";
        leadForm.reset();
        startDownload();
      });
    });
    document.getElementById("lead-skip").addEventListener("click", startDownload);
    document.getElementById("lead-close").addEventListener("click", function () { leadDialog.close(); });
  }

  /* ---------- 準備中の製品の体験版リクエスト（任意） ---------- */
  var reqDialog = document.getElementById("req-dialog");
  var reqForm = document.getElementById("req-form");
  var reqProduct = "";
  var reqPurposes = lead.requestPurposes || ["自社の業務で試したい", "ご依頼・ご購入を検討中", "参考・勉強のため", "その他"];
  var lancersHref = cfg.lancersUrl || "https://www.lancers.jp/";

  if (reqForm) {
    fillOptions(reqForm.elements.industry, lead.industries);
    fillOptions(reqForm.elements.purpose, reqPurposes);
    // 自由記述は、Google フォームに質問を足して entries.wish を入れたときだけ出す
    if (!leadEntries.wish) document.getElementById("req-wish-row").style.display = "none";
    document.getElementById("req-lancers").href = lancersHref;
  }

  function showReqStep(done) {
    document.getElementById("req-input").hidden = done;
    document.getElementById("req-done").hidden = !done;
  }

  function openRequest(p) {
    // フォームが使えないとき（未設定・古いブラウザ）は、ご相談の欄へ案内する
    if (!leadEnabled() || !reqDialog) {
      var contact = document.getElementById("contact");
      if (contact) contact.scrollIntoView({ behavior: "smooth" });
      return;
    }
    reqProduct = p.name;
    document.getElementById("req-product").textContent = p.name;
    reqForm.reset();
    showReqStep(false);
    reqDialog.showModal();
  }

  function sendRequest() {
    var data = new FormData();
    // 製品名の頭に【リクエスト】を付けて、ダウンロードの回答と見分ける
    if (leadEntries.product) data.append(leadEntries.product, "【リクエスト】" + reqProduct);
    ["industry", "purpose", "wish"].forEach(function (k) {
      var f = reqForm.elements[k];
      var v = f ? (f.value || "").trim() : "";
      if (v && leadEntries[k]) data.append(leadEntries[k], v);
    });
    var post = fetch(lead.action, { method: "POST", mode: "no-cors", body: data }).catch(function () {});
    var timeout = new Promise(function (r) { setTimeout(r, 2000); });
    return Promise.race([post, timeout]);
  }

  if (reqForm) {
    reqForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = document.getElementById("req-submit");
      btn.disabled = true;
      btn.textContent = "送信中…";
      sendRequest().then(function () {
        btn.disabled = false;
        btn.textContent = "リクエストを送る";
        showReqStep(true);
      });
    });
    ["req-close", "req-cancel", "req-ok"].forEach(function (id) {
      document.getElementById(id).addEventListener("click", function () { reqDialog.close(); });
    });
  }

  /* ---------- 制作物のカード ---------- */
  var cardsEl = document.getElementById("cards");

  function thumb(p) {
    var box = el("div", { className: "card-thumb" });
    var fallback = el("div", { className: "card-thumb-fallback" }, [
      el("span", { text: p.name })
    ]);
    if (p.image) {
      var img = el("img", { src: p.image, alt: p.name + " の画面", loading: "lazy" });
      img.addEventListener("error", function () { img.replaceWith(fallback); });
      box.appendChild(img);
    } else {
      box.appendChild(fallback);
    }
    return box;
  }

  function card(p) {
    var tags = el("ul", { className: "tags" },
      (p.categories || []).map(function (c) {
        return el("li", { className: "tag tag-" + c, text: catNames[c] || c });
      }));

    var points = el("ul", { className: "points" },
      (p.points || []).map(function (t) { return el("li", { text: t }); }));

    var tech = el("p", { className: "tech", text: (p.tech || []).join(" / ") });

    var pkg = null;
    if (p.packages && p.packages.length) {
      pkg = el("p", { className: "packages" }, [
        el("span", { className: "packages-label", text: "ランサーズの製品：" }),
        document.createTextNode(p.packages.join("、"))
      ]);
    }

    var note = p.note ? el("p", { className: "card-note", text: p.note }) : null;

    var action;
    if (p.file && p.tag) {
      action = el("a", {
        className: "btn btn-primary btn-block",
        href: cfg.downloadBase + encodeURIComponent(p.tag) + "/" + encodeURIComponent(p.file),
        text: "体験版をダウンロード（zip）"
      });
      action.addEventListener("click", function (e) {
        if (!leadEnabled()) return;           // アンケート未設定なら、そのままダウンロード
        e.preventDefault();
        openLead(p, action.href);
      });
    } else {
      action = el("button", { type: "button", className: "btn btn-request btn-block", text: "体験版をリクエスト" });
      action.addEventListener("click", function () { openRequest(p); });
    }

    return el("article", { className: "card", "data-cats": (p.categories || []).join(" ") }, [
      thumb(p),
      el("div", { className: "card-body" }, [
        tags,
        el("h3", { className: "card-title", text: p.name }),
        el("p", { className: "card-summary", text: p.summary }),
        points,
        note,
        tech,
        pkg
      ]),
      el("div", { className: "card-foot" }, [action])
    ]);
  }

  (cfg.products || []).forEach(function (p) { cardsEl.appendChild(card(p)); });

  /* ---------- 絞り込み ---------- */
  var filtersEl = document.getElementById("filters");
  var filterDefs = [{ id: "all", name: "すべて" }].concat(cfg.categories || []);

  filterDefs.forEach(function (f, i) {
    var b = el("button", {
      type: "button",
      className: "filter" + (i === 0 ? " is-active" : ""),
      "aria-pressed": i === 0 ? "true" : "false",
      "data-filter": f.id,
      text: f.name
    });
    b.addEventListener("click", function () {
      Array.prototype.forEach.call(filtersEl.children, function (x) {
        x.classList.remove("is-active");
        x.setAttribute("aria-pressed", "false");
      });
      b.classList.add("is-active");
      b.setAttribute("aria-pressed", "true");
      Array.prototype.forEach.call(cardsEl.children, function (c) {
        var cats = (c.getAttribute("data-cats") || "").split(" ");
        c.hidden = !(f.id === "all" || cats.indexOf(f.id) !== -1);
      });
    });
    filtersEl.appendChild(b);
  });

  /* ---------- 配布ページへの案内 ---------- */
  var relNote = document.getElementById("releases-note");
  if (cfg.releasesPage) {
    relNote.appendChild(document.createTextNode("過去のバージョンや更新内容は "));
    relNote.appendChild(el("a", { href: cfg.releasesPage, target: "_blank", rel: "noopener", text: "配布ページ（GitHub）" }));
    relNote.appendChild(document.createTextNode(" で確認できます。"));
  }

  document.getElementById("hours").textContent = cfg.hours || "";

  /* ---------- ご相談の文面づくり ---------- */
  var topic = document.getElementById("topic");
  var topics = [];
  (cfg.products || []).forEach(function (p) {
    (p.packages || []).forEach(function (name) {
      if (topics.indexOf(name) === -1) topics.push(name);
    });
  });
  topics.push("新しく作りたいもの・既存アプリの改修", "まだ決まっていない（相談したい）");
  topics.forEach(function (t) { topic.appendChild(el("option", { value: t, text: t })); });

  var form = document.getElementById("contact-form");
  var box = document.getElementById("message-box");
  var text = document.getElementById("message-text");
  var copyBtn = document.getElementById("copy-btn");
  var link = document.getElementById("lancers-link");
  var hint = document.getElementById("lancers-hint");

  if (cfg.lancersUrl) {
    link.href = cfg.lancersUrl;
    hint.textContent = "ランサーズのプロフィールから「メッセージを送る」を押し、文面を貼り付けて送ってください。";
  } else {
    link.href = "https://www.lancers.jp/";
    hint.textContent = "ランサーズで「RyuKuruWorks」を検索し、プロフィールの「メッセージを送る」から文面を貼り付けて送ってください。";
  }

  function val(name) {
    var v = (form.elements[name] && form.elements[name].value || "").trim();
    return v || "（未記入）";
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    text.value = [
      "RyuKuruWorks 様",
      "",
      "ポートフォリオサイトを見てご連絡しました。",
      "",
      "■ ご相談の内容",
      val("topic"),
      "",
      "■ 今の作業の流れ",
      val("current"),
      "",
      "■ 使っているファイルやシステム",
      val("files"),
      "",
      "■ ご希望の納期",
      val("deadline"),
      "",
      "■ ご予算の目安",
      val("budget"),
      "",
      "よろしくお願いいたします。"
    ].join("\n");
    box.hidden = false;
    copyBtn.textContent = "文面をコピー";
    box.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  copyBtn.addEventListener("click", function () {
    function done() { copyBtn.textContent = "コピーしました"; }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text.value).then(done, function () {
        text.select(); document.execCommand("copy"); done();
      });
    } else {
      text.select(); document.execCommand("copy"); done();
    }
  });
})();
