(function () {
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
  var search = document.getElementById("search");
  var clearBtn = document.getElementById("clear-search");
  var countEl = document.getElementById("result-count");
  var noResults = document.getElementById("no-results");
  if (!search || !countEl) { return; }
  var total = (typeof SITES !== "undefined" && SITES.length) ? SITES.length : document.querySelectorAll(".card").length;
  var activeFilter = "all";
  function applyFilter() {
    var q = search.value.trim().toLowerCase();
    var shown = 0;
    var cards = document.querySelectorAll(".card");
    cards.forEach(function (card) {
      var name = card.getAttribute("data-name") || "";
      var group = card.getAttribute("data-group") || "";
      var matchText = q === "" || name.indexOf(q) !== -1;
      var matchGroup = activeFilter === "all" || group === activeFilter;
      var visible = matchText && matchGroup;
      card.style.display = visible ? "" : "none";
      if (visible) { shown += 1; }
    });
    document.querySelectorAll(".group-section").forEach(function (section) {
      var anyVisible = section.querySelectorAll(".card:not([style*='none'])").length > 0;
      section.style.display = anyVisible ? "" : "none";
    });
    countEl.textContent = "Showing " + shown + " of " + total + " websites";
    if (noResults) { noResults.hidden = shown !== 0; }
  }
  search.addEventListener("input", applyFilter);
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      search.value = "";
      search.focus();
      applyFilter();
    });
  }
  document.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      activeFilter = chip.getAttribute("data-filter") || "all";
      document.querySelectorAll(".chip").forEach(function (c) {
        var active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilter();
    });
  });
  applyFilter();
})();
