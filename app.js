(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clone = function (o) { return JSON.parse(JSON.stringify(o)); };
  var DEFAULT_PW = "meep@2026";
  var DRAFT_KEY = "meep-draft";
  var FLAG = "meep-admin";

  var state = clone(window.SITE);
  var editing = false;
  var sel = 0, selImg = 0;

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function get(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, state); }
  function set(path, val) {
    var k = path.split("."), last = k.pop();
    var o = k.reduce(function (o, key) { return o[key]; }, state);
    o[last] = val;
  }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  function tel(s) { var d = digits(s); return "tel:" + (d.length === 10 ? "+91" + d : d.length > 10 && d.indexOf("91") === 0 ? "+" + d : "+91" + d.replace(/^0+/, "")); }
  function wa(s) { var d = digits(s); return "https://wa.me/" + (d.length === 10 ? "91" + d : d); }
  function sha(txt) {
    var enc = new TextEncoder().encode(txt);
    return crypto.subtle.digest("SHA-256", enc).then(function (b) {
      return Array.prototype.map.call(new Uint8Array(b), function (x) { return ("0" + x.toString(16)).slice(-2); }).join("");
    });
  }

  /* ---------- draft (owner's browser only) ---------- */
  function loadDraft() {
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT_KEY) || "null");
      if (d && d.base === window.SITE.rev) state = d.data;
    } catch (e) {}
  }
  var saveTimer;
  function persist() {
    setSave("Saving...");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ base: window.SITE.rev, data: state }));
        setSave("Saved in this browser. Download content.js to publish.");
      } catch (e) {
        setSave("Browser storage is full. Download content.js now so you do not lose work.");
      }
    }, 350);
  }
  function setSave(t) { var s = $("#saveState"); if (s) s.textContent = t; }

  /* ---------- rendering ---------- */
  function fill(root) {
    $$("[data-path]", root).forEach(function (el) {
      if (el === document.activeElement) return;
      var v = get(el.getAttribute("data-path"));
      if (v != null) el.textContent = v;
    });
  }
  function imgs(root) {
    $$("[data-imgpath]", root).forEach(function (box) {
      var src = get(box.getAttribute("data-imgpath"));
      var img = $("img", box);
      if (img) { if (src) { img.src = src; img.hidden = false; } else { img.removeAttribute("src"); img.hidden = true; } }
    });
  }

  function renderFacts() {
    $("#facts").innerHTML = state.hero.facts.map(function (f, i) {
      return '<li><b data-path="hero.facts.' + i + '.t"></b><span data-path="hero.facts.' + i + '.d"></span></li>';
    }).join("");
  }

  function renderServices() {
    var items = state.services.items;
    if (sel >= items.length) sel = Math.max(0, items.length - 1);
    $("#svcList").innerHTML = items.map(function (s, i) {
      return '<div class="svc-item' + (i === sel ? " on" : "") + '">' +
        '<button class="svc-btn" role="tab" aria-selected="' + (i === sel) + '" data-sel="' + i + '">' + esc(s.title) + "</button>" +
        '<span class="reorder ed"><button class="mini" data-mv="' + i + '" data-d="-1" aria-label="Move up">&uarr;</button><button class="mini" data-mv="' + i + '" data-d="1" aria-label="Move down">&darr;</button></span></div>';
    }).join("") + '<button class="mini add ed" id="addSvc">+ Add a service</button>';
    renderPanel();
  }

  function renderPanel() {
    var items = state.services.items, p = $("#svcPanel");
    var s = items[sel];
    if (!s) { p.innerHTML = '<p class="txt">No services yet.</p>'; return; }
    if (selImg >= s.images.length) selImg = Math.max(0, s.images.length - 1);
    var main = s.images[selImg];
    p.innerHTML =
      '<h3 class="stencil" data-path="services.items.' + sel + '.title"></h3>' +
      '<p class="txt" data-path="services.items.' + sel + '.text"></p>' +
      '<div class="stage">' + (main ? '<img src="' + esc(main) + '" alt="' + esc(s.title) + ' job photo ' + (selImg + 1) + '">' : '<div class="ini" style="font-size:1.4rem">No photo yet</div>') +
      '<div class="imgedit ed">' + (main ? '<button class="mini" data-replace="' + selImg + '">Replace this photo</button>' : "") + "</div></div>" +
      '<div class="thumbs">' + s.images.map(function (src, j) {
        return '<div class="thumb' + (j === selImg ? " on" : "") + '" data-th="' + j + '" role="button" tabindex="0" aria-label="Show photo ' + (j + 1) + '"><img src="' + esc(src) + '" alt=""><button class="x" data-rmimg="' + j + '" aria-label="Remove photo">&times;</button></div>';
      }).join("") + '<button class="addph" data-addimg="1">+ Photo</button></div>' +
      '<div style="margin-top:1rem"><button class="mini del ed" data-delsvc="1">Delete this service</button></div>';
    fill(p);
    applyEditable(p);
  }

  function renderPorts() {
    $("#river").innerHTML = state.ports.items.map(function (it, i) {
      return '<li><b data-path="ports.items.' + i + '.name"></b><small data-path="ports.items.' + i + '.note"></small>' +
        '<button class="mini del ed" data-delport="' + i + '" style="align-self:flex-start;margin-top:.3rem">Remove</button></li>';
    }).join("") + '<li class="ed"><button class="mini add" id="addPort">+ Add a port</button></li>';
  }

  function renderWhy() {
    $("#whyList").innerHTML = state.why.items.map(function (it, i) {
      return '<div class="why-i"><h3 data-path="why.items.' + i + '.t"></h3><p data-path="why.items.' + i + '.d"></p>' +
        '<button class="mini del ed" data-delwhy="' + i + '" style="margin-top:.6rem">Remove</button></div>';
    }).join("") + '<div class="why-i ed" style="border:0"><button class="mini add" id="addWhy">+ Add a point</button></div>';
  }

  function initials(n) { return String(n || "").split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase(); }
  function renderDirs() {
    $("#dirs").innerHTML = state.directors.items.map(function (d, i) {
      return '<article class="dir"><div class="imgbox" data-imgpath="directors.items.' + i + '.photo">' +
        (d.photo ? '<img src="' + esc(d.photo) + '" alt="Portrait of ' + esc(d.name) + '">' : '<div class="ini" aria-hidden="true">' + esc(initials(d.name)) + "</div>") +
        '<div class="imgedit ed"><button class="mini" data-dirphoto="' + i + '">' + (d.photo ? "Replace photo" : "Upload photo") + "</button></div></div>" +
        '<div class="dir-b"><h3 data-path="directors.items.' + i + '.name"></h3><p class="role" data-path="directors.items.' + i + '.role"></p>' +
        '<p class="bio" data-path="directors.items.' + i + '.bio"></p>' +
        '<a href="' + tel(d.phone) + '" data-phonelink="' + i + '"><span data-path="directors.items.' + i + '.phone"></span></a>' +
        '<div><button class="mini del ed" data-deldir="' + i + '" style="margin-top:.8rem">Remove this person</button></div></div></article>';
    }).join("") + '<div class="ed"><button class="mini add" id="addDir">+ Add a person</button></div>';
  }

  function renderContact() {
    var c = state.contact;
    $("#cdl").innerHTML =
      '<div><dt>Office and factory</dt><dd data-path="contact.address"></dd></div>' +
      '<div><dt>Landline</dt><dd><a data-clink="landline" href="' + tel(c.landline) + '" data-path="contact.landline"></a></dd></div>' +
      '<div><dt>Mobile</dt><dd><a data-clink="mobile1" href="' + tel(c.mobile1) + '" data-path="contact.mobile1"></a>' + (c.mobile2 ? ' &nbsp;/&nbsp; <a data-clink="mobile2" href="' + tel(c.mobile2) + '" data-path="contact.mobile2"></a>' : "") + "</dd></div>" +
      '<div><dt>Email</dt><dd><a data-clink="email" href="mailto:' + esc(c.email) + '" data-path="contact.email"></a></dd></div>';
    $("#footAddr").textContent = c.address;
    $("#footGst").setAttribute("data-path", "contact.gstin");
    $("#heroCall").href = tel(c.mobile1);
    var waUrl = wa(c.mobile1) + "?text=" + encodeURIComponent("Hello, I need a ship repair quote.");
    $("#waBtn").href = waUrl; $("#qWa").href = waUrl;
    $("#qCall").href = tel(c.mobile1); $("#dlgCall").href = tel(c.mobile1); $("#dlgCall").textContent = c.mobile1;
    var q = encodeURIComponent(c.mapQuery || c.address);
    var embed = "https://maps.google.com/maps?q=" + q + "&z=15&output=embed";
    var fr = $("#mapFrame"); if (fr.getAttribute("src") !== embed) fr.setAttribute("src", embed);
    $("#dirBtn").href = c.mapUrl || ("https://www.google.com/maps/dir/?api=1&destination=" + q);
    $("#mapBtn").href = c.mapUrl || ("https://www.google.com/maps/search/?api=1&query=" + q);
  }

  function renderClients() {
    $("#clientList").innerHTML = state.clients.items.map(function (c, i) {
      return '<li><b data-path="clients.items.' + i + '.name"></b><span class="pl" data-path="clients.items.' + i + '.place"></span>' +
        '<span class="ed"><button class="mini del" data-delclient="' + i + '">Remove</button></span></li>';
    }).join("") + '<li class="ed"><button class="mini add" id="addClient">+ Add a company</button></li>';
  }

  function stars(n) { n = Math.max(0, Math.min(5, +n || 0)); return "\u2605\u2605\u2605\u2605\u2605".slice(0, n) + "\u2606\u2606\u2606\u2606\u2606".slice(0, 5 - n); }
  function renderReviews() {
    var it = state.reviews.items;
    if (it.length) {
      var avg = it.reduce(function (a, r) { return a + (+r.rating || 0); }, 0) / it.length;
      $("#revSum").innerHTML = '<p class="avg"><span class="stars" aria-hidden="true">' + stars(Math.round(avg)) + "</span> <b>" + avg.toFixed(1) + "</b> out of 5 from " + it.length + " review" + (it.length > 1 ? "s" : "") + "</p>";
    } else $("#revSum").innerHTML = "";
    $("#revList").innerHTML = (it.length ? it.map(function (r, i) {
      return '<figure class="rev"><div class="stars" role="img" aria-label="' + (+r.rating || 0) + ' out of 5 stars">' + stars(r.rating) + "</div>" +
        '<blockquote data-path="reviews.items.' + i + '.text"></blockquote>' +
        '<figcaption><b data-path="reviews.items.' + i + '.name"></b> <span data-path="reviews.items.' + i + '.vessel"></span></figcaption>' +
        '<div class="ed revtools"><label>Rating <select data-rate="' + i + '">' + [1, 2, 3, 4, 5].map(function (n) { return "<option" + (n === +r.rating ? " selected" : "") + ">" + n + "</option>"; }).join("") + '</select></label><button class="mini del" data-delrev="' + i + '">Remove</button></div></figure>';
    }).join("") : '<p class="rev-empty" data-path="reviews.empty"></p>') +
      '<div class="ed"><button class="mini add" id="addRev">+ Add a review</button></div>';
  }

  function renderAll() {
    document.title = state.brand.name + ", ship repairs and maintenance in Kolkata";
    renderFacts(); renderServices(); renderPorts(); renderClients(); renderWhy(); renderReviews(); renderDirs(); renderContact();
    fill(document); imgs(document);
    applyEditable(document);
  }

  /* ---------- edit mode ---------- */
  function applyEditable(root) {
    $$("[data-path]", root).forEach(function (el) {
      if (editing) { el.setAttribute("contenteditable", "true"); el.setAttribute("spellcheck", "true"); }
      else { el.removeAttribute("contenteditable"); }
    });
    if (editing) $$(".hero-img", root).forEach(function () {});
  }

  function addHeroImgButton() {
    var box = $(".hero-img");
    if (!$(".imgedit", box)) {
      var d = document.createElement("div");
      d.className = "imgedit ed";
      d.style.cssText = "top:84px;right:var(--gut)";
      d.innerHTML = '<button class="mini" data-heroimg="1">Change cover photo</button>';
      box.appendChild(d);
    }
  }

  function enterEdit() {
    editing = true;
    try { sessionStorage.setItem(FLAG, "1"); } catch (e) {}
    loadDraft();
    document.body.classList.add("editing");
    $("#editbar").hidden = false;
    addHeroImgButton();
    renderAll();
    persistIfChanged();
  }
  function persistIfChanged() { /* keep draft alive for this rev */ }
  function exitEdit() {
    editing = false;
    try { sessionStorage.removeItem(FLAG); } catch (e) {}
    document.body.classList.remove("editing");
    $("#editbar").hidden = true;
    state = clone(window.SITE);
    renderAll();
    if (location.hash === "#admin") history.replaceState(null, "", location.pathname);
  }

  /* image picking + resize */
  function pickImage(max, cb) {
    var inp = $("#filePick");
    inp.value = "";
    inp.onchange = function () {
      var f = inp.files && inp.files[0]; if (!f) return;
      var r = new FileReader();
      r.onload = function () {
        var im = new Image();
        im.onload = function () {
          var k = Math.min(1, max / Math.max(im.width, im.height));
          var c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          cb(c.toDataURL("image/jpeg", 0.8));
        };
        im.src = r.result;
      };
      r.readAsDataURL(f);
    };
    inp.click();
  }

  /* ---------- events ---------- */
  document.addEventListener("input", function (e) {
    if (!editing) return;
    var p = e.target.getAttribute && e.target.getAttribute("data-path");
    if (!p) return;
    set(p, e.target.textContent);
    $$('[data-path="' + p + '"]').forEach(function (o) { if (o !== e.target) o.textContent = e.target.textContent; });
    persist();
  });
  document.addEventListener("focusout", function (e) {
    if (!editing) return;
    var p = e.target.getAttribute && e.target.getAttribute("data-path");
    if (!p) return;
    if (/^services\.items\.\d+\.title$/.test(p)) {
      var b = $('[data-sel="' + sel + '"]'); if (b) b.textContent = state.services.items[sel].title;
    }
    if (/^contact\./.test(p) || /\.phone$/.test(p)) renderContact(), fill($("#cdl")), applyEditable($("#cdl")), renderDirs(), fill($("#dirs")), imgs($("#dirs")), applyEditable($("#dirs"));
    if (/^directors\.items\.\d+\.name$/.test(p)) { renderDirs(); fill($("#dirs")); imgs($("#dirs")); applyEditable($("#dirs")); }
  });
  document.addEventListener("paste", function (e) {
    if (!editing || !e.target.isContentEditable) return;
    e.preventDefault();
    var t = (e.clipboardData || window.clipboardData).getData("text/plain");
    document.execCommand("insertText", false, t);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Enter" && editing && e.target.isContentEditable && /^(B|SMALL|SPAN|H1|H2|H3|DD|A)$/.test(e.target.tagName)) e.preventDefault();
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("thumb")) { e.preventDefault(); e.target.click(); }
  });

  function reflow() { renderServices(); fill($("#services")); applyEditable($("#services")); }

  document.addEventListener("click", function (e) {
    var t = e.target;
    var a = t.closest && t.closest("a[data-path], .svc-panel a");
    if (editing && a) e.preventDefault();

    var cl = t.closest && t.closest("[data-close]");
    if (cl) { cl.closest("dialog").close(); return; }
    var op = t.closest && t.closest("[data-open-problem]");
    if (op) { e.preventDefault(); if (!editing) openProblem(); return; }

    var b;
    if ((b = t.closest("[data-sel]"))) { sel = +b.dataset.sel; selImg = 0; renderServices(); return; }
    if ((b = t.closest("[data-rmimg]"))) { e.stopPropagation(); state.services.items[sel].images.splice(+b.dataset.rmimg, 1); selImg = 0; persist(); renderPanel(); return; }
    if ((b = t.closest("[data-th]"))) { selImg = +b.dataset.th; renderPanel(); return; }
    if ((b = t.closest("[data-mv]"))) {
      var i = +b.dataset.mv, d = +b.dataset.d, arr = state.services.items, j = i + d;
      if (j < 0 || j >= arr.length) return;
      var x = arr[i]; arr[i] = arr[j]; arr[j] = x; if (sel === i) sel = j; else if (sel === j) sel = i;
      persist(); renderServices(); return;
    }
    if (t.id === "addSvc") { state.services.items.push({ title: "New service", text: "Describe this service in a sentence or two.", images: [] }); sel = state.services.items.length - 1; selImg = 0; persist(); renderServices(); return; }
    if (t.closest("[data-delsvc]")) { if (confirm("Delete this service and its photos?")) { state.services.items.splice(sel, 1); sel = 0; selImg = 0; persist(); renderServices(); } return; }
    if (t.closest("[data-addimg]")) { pickImage(1400, function (u) { state.services.items[sel].images.push(u); selImg = state.services.items[sel].images.length - 1; persist(); renderPanel(); }); return; }
    if ((b = t.closest("[data-replace]"))) { pickImage(1400, function (u) { state.services.items[sel].images[+b.dataset.replace] = u; persist(); renderPanel(); }); return; }

    if (t.closest("[data-heroimg]")) { pickImage(2000, function (u) { state.hero.image = u; persist(); imgs($(".hero")); }); return; }
    if ((b = t.closest("[data-dirphoto]"))) { var di = +b.dataset.dirphoto; pickImage(900, function (u) { state.directors.items[di].photo = u; persist(); renderDirs(); fill($("#dirs")); applyEditable($("#dirs")); }); return; }

    if (t.id === "addPort") { state.ports.items.push({ name: "New port", note: "Ports and anchorages" }); persist(); renderPorts(); fill($("#river")); applyEditable($("#river")); return; }
    if ((b = t.closest("[data-delport]"))) { state.ports.items.splice(+b.dataset.delport, 1); persist(); renderPorts(); fill($("#river")); applyEditable($("#river")); return; }
    if (t.id === "addWhy") { state.why.items.push({ t: "New point", d: "Explain it in a sentence." }); persist(); renderWhy(); fill($("#whyList")); applyEditable($("#whyList")); return; }
    if ((b = t.closest("[data-delwhy]"))) { state.why.items.splice(+b.dataset.delwhy, 1); persist(); renderWhy(); fill($("#whyList")); applyEditable($("#whyList")); return; }
    if (t.id === "addDir") { state.directors.items.push({ name: "Full name", role: "Director", phone: "", bio: "", photo: "" }); persist(); renderDirs(); fill($("#dirs")); applyEditable($("#dirs")); return; }
    if ((b = t.closest("[data-deldir]"))) { if (confirm("Remove this person from the site?")) { state.directors.items.splice(+b.dataset.deldir, 1); persist(); renderDirs(); fill($("#dirs")); applyEditable($("#dirs")); } return; }
    if (t.id === "addClient") { state.clients.items.push({ name: "Company name", place: "City" }); persist(); renderClients(); fill($("#clientList")); applyEditable($("#clientList")); return; }
    if ((b = t.closest("[data-delclient]"))) { state.clients.items.splice(+b.dataset.delclient, 1); persist(); renderClients(); fill($("#clientList")); applyEditable($("#clientList")); return; }
    if (t.id === "addRev") { state.reviews.items.push({ name: "Customer name", vessel: "Company or vessel", rating: 5, text: "Write the review here." }); persist(); refreshReviews(); return; }
    if ((b = t.closest("[data-delrev]"))) { state.reviews.items.splice(+b.dataset.delrev, 1); persist(); refreshReviews(); return; }
  });
  function refreshReviews() { renderReviews(); fill($("#reviews")); applyEditable($("#reviews")); }
  document.addEventListener("change", function (e) {
    var s = e.target.closest && e.target.closest("[data-rate]");
    if (!s) return;
    state.reviews.items[+s.dataset.rate].rating = +s.value; persist(); refreshReviews();
  });

  /* toolbar */
  $("#btnExport").addEventListener("click", function () {
    var out = clone(state); out.rev = (window.SITE.rev || 1) + 1;
    var txt = "/* Marine Engineering Enterprises Pvt. Ltd. - site content (revision " + out.rev + ").\n   Replace content.js in the project folder with this file, then redeploy. */\nwindow.SITE = " + JSON.stringify(out, null, 2) + ";\n";
    var blob = new Blob([txt], { type: "text/javascript" });
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "content.js";
    document.body.appendChild(a); a.click(); a.remove();
    setSave("content.js downloaded. Replace the file in your project and redeploy.");
    $("#helpDlg").showModal();
  });
  $("#btnHelp").addEventListener("click", function () { $("#helpDlg").showModal(); });
  $("#btnReset").addEventListener("click", function () {
    if (confirm("Throw away all edits made in this browser and go back to the published version?")) {
      try { localStorage.removeItem(DRAFT_KEY); } catch (e) {}
      state = clone(window.SITE); renderAll(); setSave("Edits discarded.");
    }
  });
  $("#btnExit").addEventListener("click", exitEdit);
  $("#btnPw").addEventListener("click", function () {
    var n = prompt("Type a new admin password (at least 6 characters). It takes effect after you publish.");
    if (!n) return;
    if (n.length < 6) { alert("Use at least 6 characters."); return; }
    sha(n).then(function (h) { state.adminHash = h; persist(); setSave("Password changed. Download content.js to keep it."); });
  });

  /* login */
  function openLogin() { $("#pwErr").hidden = true; $("#pw").value = ""; $("#loginDlg").showModal(); $("#pw").focus(); }
  $("#adminLink").addEventListener("click", function (e) { e.preventDefault(); openLogin(); });
  $("#loginForm").addEventListener("submit", function (e) {
    var v = e.submitter && e.submitter.value;
    if (v !== "ok") return;
    e.preventDefault();
    var pw = $("#pw").value;
    sha(pw).then(function (h) {
      if (h === state.adminHash || h === window.SITE.adminHash) { $("#loginDlg").close(); enterEdit(); }
      else { $("#pwErr").hidden = false; }
    });
  });

  /* forms: sent to the owner's email; falls back to the visitor's email app */
  function openProblem() {
    var d = $("#probDlg"), m = $(".formmsg", d); m.textContent = ""; m.className = "formmsg";
    d.showModal(); var i = $("input[name=name]", d); if (i) i.focus();
  }
  function sendForm(fields, subject) {
    var payload = { _subject: subject, _template: "table", _captcha: "false" };
    Object.keys(fields).forEach(function (k) { payload[k] = fields[k]; });
    return fetch("https://formsubmit.co/ajax/" + encodeURIComponent(state.contact.email), {
      method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(payload)
    }).then(function (r) { if (!r.ok) throw new Error("http"); return r.json(); })
      .then(function (res) { if (!(res && (res.success === true || res.success === "true"))) throw new Error("fail"); });
  }
  function wireForm(form, opts) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = $(".formmsg", form), btn = $("button[type=submit]", form), f = {};
      new FormData(form).forEach(function (v, k) { f[k] = v; });
      if (f._honey) return;
      delete f._honey;
      var err = opts.check && opts.check(f);
      if (err) { msg.className = "formmsg bad"; msg.textContent = err; return; }
      var label = btn.textContent; btn.disabled = true; btn.textContent = "Sending...";
      sendForm(f, opts.subject(f)).then(function () {
        msg.className = "formmsg good"; msg.textContent = opts.ok; form.reset();
      }).catch(function () {
        msg.className = "formmsg bad";
        msg.textContent = "We could not send this online, so your email app is opening to finish sending. If it does not open, call " + state.contact.mobile1 + ".";
        var body = Object.keys(f).map(function (k) { return k + ": " + f[k]; }).join("\n");
        location.href = "mailto:" + state.contact.email + "?subject=" + encodeURIComponent(opts.subject(f)) + "&body=" + encodeURIComponent(body);
      }).then(function () { btn.disabled = false; btn.textContent = label; });
    });
  }
  wireForm($("#quoteForm"), { subject: function (f) { return "Repair enquiry from " + f.name; }, ok: "Sent. We will call you back soon." });
  wireForm($("#probForm"), { subject: function (f) { return "Ship repair enquiry from " + f.name + (f.urgent ? " (URGENT)" : ""); }, ok: "Sent. We will call you back soon." });
  wireForm($("#reviewForm"), {
    check: function (f) { return f.rating ? "" : "Choose a star rating first."; },
    subject: function (f) { return "New review: " + f.rating + " stars from " + f.name; },
    ok: "Thank you. Your review is with us and will appear here after we check it."
  });

  /* rail scroll-spy */
  function spy() {
    var secs = ["top", "home", "services", "ports", "clients", "why", "reviews", "people", "contact"].map(function (id) { return document.getElementById(id); });
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        if (!en.isIntersecting) return;
        $$("#rail a").forEach(function (a) { a.classList.toggle("on", a.dataset.sec === en.target.id); });
        var cls = en.target.className;
        $("#rail").classList.toggle("onlight", /\b(light|paper|steel)\b/.test(cls));
        document.body.classList.toggle("at-contact", en.target.id === "contact");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secs.forEach(function (s) { if (s) io.observe(s); });
  }

  /* boot */
  function boot() {
    var go = function (hash) {
      state = clone(window.SITE);
      var flagged = false;
      try { flagged = sessionStorage.getItem(FLAG) === "1"; } catch (e) {}
      if (!window.SITE.adminHash) window.SITE.adminHash = hash;
      state.adminHash = window.SITE.adminHash;
      renderAll(); spy();
      if (flagged) enterEdit();
      else if (location.hash === "#admin") openLogin();
    };
    if (window.SITE.adminHash) go(window.SITE.adminHash);
    else sha(DEFAULT_PW).then(go);
  }
  window.addEventListener("hashchange", function () { if (location.hash === "#admin" && !editing) openLogin(); });
  boot();
})();
