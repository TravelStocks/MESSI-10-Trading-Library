(function () {
  "use strict";

  var MAX_RESULTS = 60;
  var SNIPPET_RADIUS = 48;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function normalizeText(value) {
    return (value || "").replace(/\s+/g, " ").trim();
  }

  function decodeHashId(href) {
    if (!href || href.charAt(0) !== "#") return "";
    var raw = href.slice(1);
    try {
      return decodeURIComponent(raw);
    } catch (e) {
      return raw;
    }
  }

  function buildHighlightedFragment(text, terms) {
    var fragment = document.createDocumentFragment();
    if (!text) return fragment;
    var cleanTerms = terms.filter(Boolean);
    if (cleanTerms.length === 0) {
      fragment.appendChild(document.createTextNode(text));
      return fragment;
    }

    var lower = text.toLowerCase();
    var lowerTerms = cleanTerms.map(function (term) {
      return term.toLowerCase();
    });
    var cursor = 0;

    while (cursor < text.length) {
      var bestPos = -1;
      var bestLen = 0;

      for (var i = 0; i < lowerTerms.length; i += 1) {
        var idx = lower.indexOf(lowerTerms[i], cursor);
        if (idx === -1) continue;
        if (bestPos === -1 || idx < bestPos || (idx === bestPos && lowerTerms[i].length > bestLen)) {
          bestPos = idx;
          bestLen = lowerTerms[i].length;
        }
      }

      if (bestPos === -1 || bestLen === 0) {
        fragment.appendChild(document.createTextNode(text.slice(cursor)));
        break;
      }

      if (bestPos > cursor) {
        fragment.appendChild(document.createTextNode(text.slice(cursor, bestPos)));
      }

      var mark = document.createElement("mark");
      mark.textContent = text.slice(bestPos, bestPos + bestLen);
      fragment.appendChild(mark);
      cursor = bestPos + bestLen;
    }

    return fragment;
  }

  function makeSnippet(text, terms) {
    if (!text) return "";
    if (text.length <= SNIPPET_RADIUS * 2 + 12) return text;

    var lower = text.toLowerCase();
    var firstMatch = -1;
    for (var i = 0; i < terms.length; i += 1) {
      var idx = lower.indexOf(terms[i].toLowerCase());
      if (idx !== -1 && (firstMatch === -1 || idx < firstMatch)) {
        firstMatch = idx;
      }
    }

    if (firstMatch === -1) {
      return text.slice(0, SNIPPET_RADIUS * 2) + "…";
    }

    var start = Math.max(0, firstMatch - SNIPPET_RADIUS);
    var end = Math.min(text.length, firstMatch + SNIPPET_RADIUS + 24);
    var prefix = start > 0 ? "…" : "";
    var suffix = end < text.length ? "…" : "";
    return prefix + text.slice(start, end).trim() + suffix;
  }

  function getDirectChapterText(section) {
    var parts = [];
    var children = section.children;
    for (var i = 0; i < children.length; i += 1) {
      var child = children[i];
      if (child.tagName === "SECTION" && child.classList.contains("subsection")) continue;
      parts.push(normalizeText(child.textContent));
    }
    return normalizeText(parts.join(" "));
  }

  function buildSearchIndex(bookRoot) {
    var items = [];
    if (!bookRoot) return items;

    var sections = bookRoot.querySelectorAll("section.chapter[id], section#appendix");
    for (var i = 0; i < sections.length; i += 1) {
      var chapter = sections[i];
      var chapterId = chapter.id;
      if (!chapterId) continue;

      var h2 = chapter.querySelector("h2");
      var chapterTitle = normalizeText(
        chapter.getAttribute("data-title") || (h2 ? h2.textContent : "") || chapterId
      );

      var subsections = chapter.querySelectorAll("section.subsection");
      if (subsections.length === 0) {
        var fullText = normalizeText(chapter.textContent);
        items.push({
          id: chapterId,
          title: chapterTitle,
          text: fullText,
          titleLower: chapterTitle.toLowerCase(),
          textLower: fullText.toLowerCase(),
        });
        continue;
      }

      var introText = getDirectChapterText(chapter);
      if (introText) {
        items.push({
          id: chapterId,
          title: chapterTitle,
          text: introText,
          titleLower: chapterTitle.toLowerCase(),
          textLower: introText.toLowerCase(),
        });
      }

      for (var j = 0; j < subsections.length; j += 1) {
        var sub = subsections[j];
        var h3 = sub.querySelector("h3");
        var subTitle = normalizeText(
          sub.getAttribute("data-title") || (h3 ? h3.textContent : "") || ""
        );
        var targetId = sub.id || (h3 && h3.id) || chapterId;
        var combinedTitle = subTitle ? chapterTitle + " · " + subTitle : chapterTitle;
        var subText = normalizeText(sub.textContent);

        items.push({
          id: targetId,
          title: combinedTitle,
          text: subText,
          titleLower: combinedTitle.toLowerCase(),
          textLower: subText.toLowerCase(),
        });
      }
    }

    return items;
  }

  function init() {
    var body = document.body;
    var bookRoot = document.getElementById("book");
    var sidebar = document.getElementById("sidebar");
    var tocNav = document.getElementById("toc");
    var tocToggle = document.getElementById("toc-toggle");
    var searchToggle = document.getElementById("search-toggle");
    var printButton = document.getElementById("print-book");
    var searchDialog = document.getElementById("search-dialog");
    var searchClose = document.getElementById("search-close");
    var searchInput = document.getElementById("book-search");
    var searchCount = document.getElementById("search-count");
    var searchResults = document.getElementById("search-results");

    /* 1. 移动端目录开关（body.toc-open） */
    function setTocOpen(open) {
      body.classList.toggle("toc-open", open);
      if (tocToggle) {
        tocToggle.setAttribute("aria-expanded", open ? "true" : "false");
      }
    }

    if (tocToggle) {
      tocToggle.setAttribute("aria-expanded", body.classList.contains("toc-open") ? "true" : "false");
      tocToggle.addEventListener("click", function () {
        setTocOpen(!body.classList.contains("toc-open"));
      });
    }

    document.addEventListener("click", function (event) {
      if (!body.classList.contains("toc-open")) return;
      var target = event.target;
      if (!(target instanceof Node)) return;
      if (sidebar && sidebar.contains(target)) return;
      if (tocToggle && tocToggle.contains(target)) return;
      setTocOpen(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && body.classList.contains("toc-open")) {
        setTocOpen(false);
      }
    });

    /* 2. 打印按钮 */
    if (printButton) {
      printButton.addEventListener("click", function () {
        setTocOpen(false);
        window.print();
      });
    }

    /* 3. 目录 aria-current 与滚动高亮 */
    var tocLinks = tocNav ? Array.prototype.slice.call(tocNav.querySelectorAll('a[href^="#"]')) : [];
    var linkById = Object.create(null);
    var trackedSections = [];

    for (var i = 0; i < tocLinks.length; i += 1) {
      var link = tocLinks[i];
      var id = decodeHashId(link.getAttribute("href"));
      if (!id) continue;
      linkById[id] = link;
      var targetEl = document.getElementById(id);
      if (targetEl) trackedSections.push({id: id, el: targetEl});
    }

    var currentActiveId = "";

    function setActiveToc(id) {
      if (!id || id === currentActiveId || !linkById[id]) return;
      currentActiveId = id;
      for (var k = 0; k < tocLinks.length; k += 1) {
        var item = tocLinks[k];
        if (item === linkById[id]) {
          item.setAttribute("aria-current", "location");
        } else {
          item.removeAttribute("aria-current");
        }
      }

      if (sidebar && window.innerWidth > 960) {
        var activeLink = linkById[id];
        var sbRect = sidebar.getBoundingClientRect();
        var lkRect = activeLink.getBoundingClientRect();
        if (lkRect.top < sbRect.top + 24 || lkRect.bottom > sbRect.bottom - 24) {
          activeLink.scrollIntoView({
            block: "nearest",
            behavior: prefersReducedMotion() ? "auto" : "smooth",
          });
        }
      }
    }

    if (tocNav) {
      tocNav.addEventListener("click", function (event) {
        var target = event.target;
        var anchor = target && target.closest ? target.closest('a[href^="#"]') : null;
        if (!anchor) return;
        var targetId = decodeHashId(anchor.getAttribute("href"));
        if (targetId) setActiveToc(targetId);
        setTocOpen(false);
      });
    }

    function syncActiveFromScroll() {
      if (trackedSections.length === 0) return;
      var threshold = 110;
      var chosen = trackedSections[0].id;
      for (var idx = 0; idx < trackedSections.length; idx += 1) {
        var rect = trackedSections[idx].el.getBoundingClientRect();
        if (rect.top <= threshold) {
          chosen = trackedSections[idx].id;
        } else {
          break;
        }
      }
      setActiveToc(chosen);
    }

    var scrollTimer = 0;
    window.addEventListener(
      "scroll",
      function () {
        if (scrollTimer) return;
        scrollTimer = window.requestAnimationFrame(function () {
          scrollTimer = 0;
          syncActiveFromScroll();
        });
      },
      {passive: true}
    );

    window.addEventListener("hashchange", function () {
      var hashId = decodeHashId(window.location.hash);
      if (hashId && linkById[hashId]) {
        setActiveToc(hashId);
      } else {
        syncActiveFromScroll();
      }
    });

    var initialHash = decodeHashId(window.location.hash);
    if (initialHash && linkById[initialHash]) {
      setActiveToc(initialHash);
    } else {
      syncActiveFromScroll();
    }

    /* 4. 本地全文搜索（dialog#search-dialog，纯 DOM 节点构建） */
    var searchIndex = buildSearchIndex(bookRoot);
    var lastTrigger = null;

    function isDialogOpen() {
      return Boolean(searchDialog && searchDialog.hasAttribute("open"));
    }

    function clearElement(node) {
      if (!node) return;
      while (node.firstChild) {
        node.removeChild(node.firstChild);
      }
    }

    function renderIdleSearchState() {
      if (searchCount) {
        searchCount.textContent = "输入关键词检索全书章节（共 " + searchIndex.length + " 个条目）";
      }
      clearElement(searchResults);
    }

    function navigateToAnchor(targetId) {
      var el = document.getElementById(targetId);
      if (!el) return;

      var parentChapter = el.closest ? el.closest("section.chapter[id], section#appendix") : null;
      if (linkById[targetId]) {
        setActiveToc(targetId);
      } else if (parentChapter && parentChapter.id && linkById[parentChapter.id]) {
        setActiveToc(parentChapter.id);
      }

      if (window.location.hash !== "#" + targetId) {
        try {
          if (typeof history.replaceState === "function") {
            history.replaceState(null, "", "#" + targetId);
          } else {
            window.location.hash = targetId;
          }
        } catch (e) {
          window.location.hash = targetId;
        }
      }

      el.scrollIntoView({
        block: "start",
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });

      if (!el.hasAttribute("tabindex")) {
        el.setAttribute("tabindex", "-1");
      }
      el.focus({preventScroll: true});
    }

    function openSearchDialog(trigger) {
      if (!searchDialog) return;
      lastTrigger = trigger || document.activeElement;
      setTocOpen(false);

      if (!isDialogOpen()) {
        if (typeof searchDialog.showModal === "function") {
          searchDialog.showModal();
        } else {
          searchDialog.setAttribute("open", "");
        }
      }

      if (searchInput) {
        if (!normalizeText(searchInput.value)) {
          renderIdleSearchState();
        }
        searchInput.focus();
        searchInput.select();
      }
    }

    function closeSearchDialog(restoreFocus) {
      if (!searchDialog) return;
      if (isDialogOpen()) {
        if (typeof searchDialog.close === "function") {
          searchDialog.close();
        } else {
          searchDialog.removeAttribute("open");
        }
      }
      if (restoreFocus && lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    function runSearch(rawQuery) {
      var query = normalizeText(rawQuery);
      if (!query) {
        renderIdleSearchState();
        return;
      }

      var terms = query.split(" ").filter(Boolean);
      var lowerTerms = terms.map(function (term) {
        return term.toLowerCase();
      });

      var matches = [];
      for (var idx = 0; idx < searchIndex.length; idx += 1) {
        var entry = searchIndex[idx];
        var matchedAll = true;
        var titleHits = 0;

        for (var t = 0; t < lowerTerms.length; t += 1) {
          var term = lowerTerms[t];
          var inTitle = entry.titleLower.indexOf(term) !== -1;
          var inText = entry.textLower.indexOf(term) !== -1;
          if (!inTitle && !inText) {
            matchedAll = false;
            break;
          }
          if (inTitle) titleHits += 1;
        }

        if (matchedAll) {
          matches.push({entry: entry, score: titleHits});
        }
      }

      matches.sort(function (a, b) {
        return b.score - a.score;
      });

      clearElement(searchResults);

      if (matches.length === 0) {
        if (searchCount) {
          searchCount.textContent = "找到 0 条结果";
        }
        if (searchResults) {
          var empty = document.createElement("p");
          empty.className = "search-empty";
          empty.textContent = "未找到与“" + query + "”相关的内容。";
          searchResults.appendChild(empty);
        }
        return;
      }

      if (searchCount) {
        searchCount.textContent =
          matches.length > MAX_RESULTS
            ? "共找到 " + matches.length + " 条结果，显示前 " + MAX_RESULTS + " 条"
            : "找到 " + matches.length + " 条结果";
      }

      if (!searchResults) return;

      var fragment = document.createDocumentFragment();
      var limit = Math.min(matches.length, MAX_RESULTS);

      for (var m = 0; m < limit; m += 1) {
        var item = matches[m].entry;
        var anchor = document.createElement("a");
        anchor.className = "search-result-item";
        anchor.setAttribute("href", "#" + item.id);
        anchor.setAttribute("data-target-id", item.id);

        var titleEl = document.createElement("span");
        titleEl.className = "search-result-title";
        titleEl.appendChild(buildHighlightedFragment(item.title, terms));

        var snippetEl = document.createElement("span");
        snippetEl.className = "search-result-snippet";
        snippetEl.appendChild(buildHighlightedFragment(makeSnippet(item.text, terms), terms));

        anchor.appendChild(titleEl);
        anchor.appendChild(snippetEl);
        fragment.appendChild(anchor);
      }

      searchResults.appendChild(fragment);
    }

    if (searchToggle) {
      searchToggle.addEventListener("click", function () {
        openSearchDialog(searchToggle);
      });
    }

    if (searchClose) {
      searchClose.addEventListener("click", function () {
        closeSearchDialog(true);
      });
    }

    if (searchDialog) {
      searchDialog.addEventListener("cancel", function (event) {
        event.preventDefault();
        closeSearchDialog(true);
      });

      searchDialog.addEventListener("click", function (event) {
        if (event.target === searchDialog) {
          closeSearchDialog(true);
        }
      });
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        runSearch(searchInput.value);
      });
    }

    if (searchResults) {
      searchResults.addEventListener("click", function (event) {
        var target = event.target;
        var anchor = target && target.closest ? target.closest("a.search-result-item") : null;
        if (!anchor) return;
        event.preventDefault();
        var targetId = anchor.getAttribute("data-target-id") || decodeHashId(anchor.getAttribute("href"));
        closeSearchDialog(false);
        if (targetId) {
          navigateToAnchor(targetId);
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        if (isDialogOpen()) {
          event.preventDefault();
          closeSearchDialog(true);
          return;
        }
        if (body.classList.contains("toc-open")) {
          event.preventDefault();
          setTocOpen(false);
          if (tocToggle) tocToggle.focus();
        }
      }
    });

    renderIdleSearchState();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
