/* Topic filter for the paper cards on the Research page.
 * Progressive enhancement: without JS every paper stays visible and the filter bar stays hidden.
 * State lives in the URL hash (#key1,key2) so a filtered view can be shared.
 */
(function () {
  "use strict";
  var bar = document.querySelector(".sg-filter");
  var papers = Array.prototype.slice.call(document.querySelectorAll(".sg-paper"));
  if (!bar || !papers.length) return;

  var buttonsEl = bar.querySelector(".sg-filter-buttons");
  var countEl = bar.querySelector(".sg-filter-count");
  var emptyEl = bar.querySelector(".sg-filter-empty");
  var tpl = bar.dataset.count || "{shown} / {total}";
  emptyEl.textContent = bar.dataset.empty || "";

  // Collect topics in order of first appearance, with their labels and counts.
  var topics = [];
  var byKey = {};
  papers.forEach(function (p) {
    p.querySelectorAll(".sg-badge").forEach(function (b) {
      var key = b.dataset.topic;
      if (!byKey[key]) {
        byKey[key] = { key: key, label: b.textContent.trim(), count: 0 };
        topics.push(byKey[key]);
      }
      byKey[key].count++;
    });
  });

  function makeButton(key, label, count) {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "sg-chip";
    btn.dataset.topic = key;
    btn.setAttribute("aria-pressed", "false");
    btn.appendChild(document.createTextNode(label));
    if (count != null) {
      var n = document.createElement("span");
      n.className = "sg-chip-n";
      n.textContent = count;
      btn.appendChild(n);
    }
    return btn;
  }

  var buttons = [makeButton("", bar.dataset.all || "All", papers.length)];
  topics.forEach(function (t) { buttons.push(makeButton(t.key, t.label, t.count)); });
  buttons.forEach(function (b) { buttonsEl.appendChild(b); });

  function readHash() {
    var raw = decodeURIComponent(location.hash.replace(/^#/, ""));
    var sel = {};
    raw.split(",").forEach(function (s) { s = s.trim(); if (byKey[s]) sel[s] = true; });
    return sel;
  }

  var selected = readHash();

  function apply() {
    var keys = Object.keys(selected);
    var shown = 0;
    papers.forEach(function (p) {
      var own = (p.dataset.topics || "").split(" ");
      var match = keys.length === 0 || own.some(function (t) { return selected[t]; });
      p.hidden = !match;
      if (match) shown++;
    });
    buttons.forEach(function (b) {
      var k = b.dataset.topic;
      var on = k === "" ? keys.length === 0 : !!selected[k];
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    papers.forEach(function (p) {
      p.querySelectorAll(".sg-badge").forEach(function (b) {
        b.classList.toggle("is-active", !!selected[b.dataset.topic]);
      });
    });
    countEl.textContent = keys.length === 0 ? "" :
      tpl.replace("{shown}", shown).replace("{total}", papers.length);
    emptyEl.hidden = shown > 0;
  }

  function writeHash() {
    var keys = Object.keys(selected);
    history.replaceState(null, "", location.pathname + location.search + (keys.length ? "#" + keys.join(",") : ""));
  }

  function toggle(key) {
    if (key === "") selected = {};
    else if (selected[key]) delete selected[key];
    else selected[key] = true;
    writeHash();
    apply();
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { toggle(b.dataset.topic); });
  });
  // A badge on a card filters by that single topic (click again to clear).
  papers.forEach(function (p) {
    p.querySelectorAll(".sg-badge").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        var key = b.dataset.topic;
        var only = Object.keys(selected).length === 1 && selected[key];
        selected = only ? {} : (function () { var o = {}; o[key] = true; return o; })();
        writeHash();
        apply();
      });
    });
  });
  window.addEventListener("hashchange", function () { selected = readHash(); apply(); });

  bar.hidden = false;
  apply();
})();
