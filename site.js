/* 体験版のダウンロードリンク・訪問カウンタ・お問い合わせフォーム */
(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var endpoint = (cfg.endpoint || "").trim();

  // ---- 体験版のダウンロードリンク
  document.querySelectorAll("[data-download]").forEach(function (a) {
    var url = (cfg.downloads || {})[a.getAttribute("data-download")];
    if (url) {
      a.href = url;
      a.rel = "noopener";
    } else {
      a.textContent = "体験版（準備中）";
      a.setAttribute("aria-disabled", "true");
      a.removeAttribute("href");
    }
  });

  // ---- ランサーズのパッケージへのボタン（URL が空のツールはボタンを出さない）
  document.querySelectorAll("[data-package]").forEach(function (a) {
    var url = (cfg.packages || {})[a.getAttribute("data-package")];
    if (url) {
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.hidden = true;
      var card = a.closest(".od-card");
      if (card) card.hidden = true;
    }
  });
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var p = (cfg.prices || {})[el.getAttribute("data-price")];
    if (p) el.textContent = p;
  });

  // ---- ランサーズのリンク
  document.querySelectorAll("[data-lancers]").forEach(function (a) {
    if (cfg.lancers) {
      a.href = cfg.lancers;
      a.target = "_blank";
      a.rel = "noopener";
    } else {
      a.hidden = true;
    }
  });

  // ---- 「このツールについて問い合わせる」→ フォームのツールを選んだ状態にする
  var toolSelect = document.getElementById("cf-tool");
  document.querySelectorAll("[data-tool]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (toolSelect) toolSelect.value = a.getAttribute("data-tool");
    });
  });

  // ---- 訪問カウンタ（同じブラウザからは1日1回だけ数える）
  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* 保存できない環境では毎回数えない */ }
  }
  if (endpoint) {
    var today = new Date().toISOString().slice(0, 10);
    var counted = storageGet("rkw_counted") === today;
    fetch(endpoint + "?action=" + (counted ? "get" : "hit"), { method: "GET" })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (typeof data.count !== "number") return;
        if (!counted) storageSet("rkw_counted", today);
        document.getElementById("visit-count").textContent = data.count.toLocaleString("ja-JP");
        document.getElementById("visit-counter").hidden = false;
      })
      .catch(function () { /* カウンタが取れなくても、ページはそのまま使える */ });
  }

  // ---- お問い合わせフォーム（ランサーズで送る文面を作る。どこにも送信しない）
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("cf-status");
  var result = document.getElementById("cf-result");
  var draft = document.getElementById("cf-draft");
  var openLink = document.getElementById("cf-open");
  var where = document.getElementById("cf-where");

  function show(kind, text) {
    status.className = "cf-status " + kind;
    status.textContent = text;
  }

  function copy(text) {
    // クリップボードにコピーする（使えないブラウザでは、文面を選択した状態にする）
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallback(); });
    }
    return Promise.resolve(fallback());
    function fallback() {
      draft.focus();
      draft.select();
      try { return document.execCommand("copy"); } catch (e) { return false; }
    }
  }

  function check() {
    var errors = [];
    [["cf-tool", "ツールを選んでください"], ["cf-kind", "ご用件を選んでください"],
     ["cf-message", "ご相談の内容を入力してください"]].forEach(function (f) {
      var el = document.getElementById(f[0]);
      var bad = !el.value.trim();
      el.setAttribute("aria-invalid", bad ? "true" : "false");
      if (bad) errors.push(f[1]);
    });
    return errors;
  }

  function buildText(el) {
    var lines = [
      "はじめまして。ポートフォリオサイトを拝見してご連絡しました。",
      "",
      "■ ツール：" + el["tool"].value,
      "■ ご用件：" + el["kind"].value,
      "■ ご希望の時期：" + (el["when"].value || "未定・相談したい"),
      "■ ご予算の目安：" + (el["budget"].value || "未定・相談したい"),
      "",
      "■ ご相談の内容",
      el["message"].value.trim(),
      "",
      "よろしくお願いいたします。"
    ];
    return lines.join("\n");
  }

  function lancersUrl(el) {
    var opt = el["tool"].selectedOptions ? el["tool"].selectedOptions[0] : el["tool"].options[el["tool"].selectedIndex];
    var key = opt ? opt.getAttribute("data-pkg") : "";
    var pkg = key && cfg.packages ? (cfg.packages[key] || "") : "";
    return pkg ? { url: pkg, where: "パッケージのページ" } : { url: cfg.lancers || "", where: "プロフィールページ" };
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var errors = check();
    if (errors.length) {
      show("err", errors.join("／"));
      var first = form.querySelector('[aria-invalid="true"]');
      if (first) first.focus();
      return;
    }
    var el = form.elements;
    var text = buildText(el);
    var target = lancersUrl(el);
    draft.value = text;
    result.hidden = false;
    where.textContent = target.where;
    // 先にコピーを始めてから（ページが前面にあるうちでないとコピーできない）、
    // ボタンを押したその場でランサーズを開く（後から開くとポップアップとして止められる）
    var copying = copy(text);
    var win = target.url ? window.open(target.url, "_blank") : null;
    if (win) win.opener = null;
    if (target.url) {
      openLink.href = target.url;
      openLink.hidden = false;
    } else {
      openLink.hidden = true;
    }
    copying.then(function (ok) {
      if (!target.url) {
        show("err", "ランサーズのページはただいま準備中です。文面は作成しました。");
      } else if (ok) {
        show("ok", win ? "文面をコピーしました。新しく開いたランサーズのページで「相談する」を押し、貼り付けて送信してください。"
                       : "文面をコピーしました。「ランサーズを開く」を押して、「相談する」から貼り付けて送信してください。");
      } else {
        show("ok", "文面を作りました。下の文面をコピーして、ランサーズの「相談する」から送信してください。");
      }
    });
  });

  document.getElementById("cf-copy").addEventListener("click", function () {
    copy(draft.value).then(function (ok) {
      show(ok ? "ok" : "err", ok ? "文面をコピーしました。" : "コピーできませんでした。文面を選択してコピーしてください。");
    });
  });
})();
