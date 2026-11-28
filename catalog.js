(function () {
  "use strict";

  var CATEGORY_ORDER = [
    "人生战略",
    "系统学习",
    "龙头模式",
    "周期案例",
    "执行风控",
    "复盘档案",
    "模型工具"
  ];

  var state = {
    items: [],
    category: "全部",
    query: ""
  };

  var sideNavEl = document.getElementById("cat-nav");
  var mobileCatsEl = document.getElementById("mobile-cats");
  var listRootEl = document.getElementById("catalog-groups");
  var staticFallbackEl = document.getElementById("catalog-static-fallback");
  var searchInputEl = document.getElementById("search-input");
  var clearIconBtn = document.getElementById("search-clear-icon");
  var resetFilterBtn = document.getElementById("reset-filter-btn");
  var emptyResetBtn = document.getElementById("empty-reset-btn");
  var retryLoadBtn = document.getElementById("retry-load-btn");
  var matchCountEl = document.getElementById("match-count");
  var filterHintEl = document.getElementById("filter-hint");
  var emptyBoxEl = document.getElementById("empty-box");
  var errorBoxEl = document.getElementById("error-box");
  var errorDetailEl = document.getElementById("error-detail");

  function safeUrl(rawUrl) {
    if (typeof rawUrl !== "string") return "#";
    var trimmed = rawUrl.trim();
    if (!trimmed) return "#";
    // 仅允许相对路径或 https 链接，拒绝 javascript: 等危险协议
    if (/^(?:javascript|data|vbscript):/i.test(trimmed)) return "#";
    try {
      return encodeURI(decodeURI(trimmed));
    } catch (e) {
      return encodeURI(trimmed);
    }
  }

  function normalizeItems(rawList) {
    if (!Array.isArray(rawList)) return [];
    return rawList
      .filter(function (entry) {
        return entry && typeof entry === "object" && typeof entry.title === "string" && typeof entry.url === "string";
      })
      .map(function (entry) {
        return {
          title: entry.title.trim(),
          category: (typeof entry.category === "string" && entry.category.trim()) || "其他",
          description: (typeof entry.description === "string" && entry.description.trim()) || "",
          url: entry.url.trim()
        };
      });
  }

  function getOrderedCategories(items) {
    var seen = {};
    var extras = [];
    items.forEach(function (item) {
      seen[item.category] = (seen[item.category] || 0) + 1;
    });
    Object.keys(seen).forEach(function (cat) {
      if (CATEGORY_ORDER.indexOf(cat) === -1) {
        extras.push(cat);
      }
    });
    return CATEGORY_ORDER.filter(function (cat) {
      return seen[cat] > 0;
    }).concat(extras);
  }

  function countByCategory(items) {
    var counts = { "全部": items.length };
    items.forEach(function (item) {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function filterItems() {
    var q = state.query.trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    return state.items.filter(function (item) {
      if (state.category !== "全部" && item.category !== state.category) {
        return false;
      }
      if (!tokens.length) return true;
      var haystack = (item.title + " " + item.description + " " + item.category).toLowerCase();
      return tokens.every(function (tok) {
        return haystack.indexOf(tok) !== -1;
      });
    });
  }

  function renderCategoryNavs() {
    var counts = countByCategory(state.items);
    var cats = ["全部"].concat(getOrderedCategories(state.items));

    if (sideNavEl) {
      sideNavEl.textContent = "";
      cats.forEach(function (cat) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-btn";
        btn.dataset.category = cat;
        btn.setAttribute("aria-pressed", state.category === cat ? "true" : "false");

        var labelSpan = document.createElement("span");
        labelSpan.textContent = cat === "全部" ? "全部分类" : cat;

        var countSpan = document.createElement("span");
        countSpan.className = "cat-count";
        countSpan.textContent = String(counts[cat] || 0);

        btn.appendChild(labelSpan);
        btn.appendChild(countSpan);
        btn.addEventListener("click", function () {
          state.category = cat;
          render();
        });
        sideNavEl.appendChild(btn);
      });
    }

    if (mobileCatsEl) {
      mobileCatsEl.textContent = "";
      cats.forEach(function (cat) {
        var pill = document.createElement("button");
        pill.type = "button";
        pill.className = "mobile-cat-pill";
        pill.dataset.category = cat;
        pill.setAttribute("aria-pressed", state.category === cat ? "true" : "false");
        pill.textContent = (cat === "全部" ? "全部" : cat) + " (" + (counts[cat] || 0) + ")";
        pill.addEventListener("click", function () {
          state.category = cat;
          render();
        });
        mobileCatsEl.appendChild(pill);
      });
    }
  }

  function renderGroups(filtered) {
    if (!listRootEl) return;
    listRootEl.textContent = "";

    var total = state.items.length;
    if (matchCountEl) {
      matchCountEl.textContent = "显示 " + filtered.length + " / " + total + " 条";
    }
    if (filterHintEl) {
      var parts = [];
      if (state.category !== "全部") parts.push("分类：" + state.category);
      if (state.query.trim()) parts.push("关键词：" + state.query.trim());
      filterHintEl.textContent = parts.length ? "当前筛选（" + parts.join(" · ") + "）" : "按分类完整展示";
    }
    if (clearIconBtn) {
      clearIconBtn.hidden = !state.query;
    }

    if (filtered.length === 0) {
      if (emptyBoxEl) emptyBoxEl.hidden = false;
      return;
    }
    if (emptyBoxEl) emptyBoxEl.hidden = true;

    var grouped = {};
    filtered.forEach(function (item) {
      if (!grouped[item.category]) grouped[item.category] = [];
      grouped[item.category].push(item);
    });

    var orderedCats = getOrderedCategories(filtered);
    orderedCats.forEach(function (cat) {
      var entries = grouped[cat];
      if (!entries || !entries.length) return;

      var sec = document.createElement("section");
      sec.className = "cat-group";

      var head = document.createElement("div");
      head.className = "cat-group-head";

      var h2 = document.createElement("h2");
      h2.textContent = cat;

      var cnt = document.createElement("span");
      cnt.className = "cat-group-count";
      cnt.textContent = entries.length + " 篇";

      head.appendChild(h2);
      head.appendChild(cnt);
      sec.appendChild(head);

      var ul = document.createElement("ul");
      ul.className = "entry-list";

      entries.forEach(function (item) {
        var li = document.createElement("li");
        li.className = "entry-item";

        var top = document.createElement("div");
        top.className = "entry-top";

        var titleWrap = document.createElement("div");
        var a = document.createElement("a");
        a.className = "entry-link";
        a.href = safeUrl(item.url);
        a.textContent = item.title;
        titleWrap.appendChild(a);

        // 对 2026-11-28 历史归档总手册加显式“历史归档”标记，避免误作现行规则
        if (item.url === "handbook/index.html") {
          var badge = document.createElement("span");
          badge.className = "entry-badge";
          badge.textContent = "2026-11-28 历史归档";
          titleWrap.appendChild(badge);
        }

        top.appendChild(titleWrap);
        li.appendChild(top);

        if (item.description) {
          var desc = document.createElement("p");
          desc.className = "entry-desc";
          desc.textContent = item.description;
          li.appendChild(desc);
        }

        ul.appendChild(li);
      });

      sec.appendChild(ul);
      listRootEl.appendChild(sec);
    });
  }

  function render() {
    var active = document.activeElement;
    var focusGroup = active && active.closest('#cat-nav, #mobile-cats');
    var category = active && active.dataset.category;
    renderCategoryNavs();
    renderGroups(filterItems());
    if (focusGroup && category) {
      Array.from(focusGroup.querySelectorAll('button')).find(function (button) {
        return button.dataset.category === category;
      })?.focus();
    }
  }

  function clearFilters(focusSearch) {
    state.category = "全部";
    state.query = "";
    if (searchInputEl) {
      searchInputEl.value = "";
      if (focusSearch) searchInputEl.focus();
    }
    render();
  }

  function showLoadError(reason) {
    if (errorBoxEl) errorBoxEl.hidden = false;
    if (errorDetailEl) {
      var isFile = window.location && window.location.protocol === "file:";
      errorDetailEl.textContent = isFile
        ? "当前以本地 file:// 方式打开，浏览器安全策略会阻止 fetch 读取 catalog.json。请通过 GitHub Pages 或本地 HTTP 服务打开；下方已保留基础静态直达入口。"
        : "未能加载 catalog.json（" + reason + "）。请检查网络连接或稍后重试；下方已保留基础静态直达入口。";
    }
    if (matchCountEl) matchCountEl.textContent = "目录数据未加载";
    if (staticFallbackEl) staticFallbackEl.hidden = false;
  }

  function loadCatalog() {
    if (errorBoxEl) errorBoxEl.hidden = true;
    if (matchCountEl) matchCountEl.textContent = "正在加载目录…";

    var embedded = document.getElementById('catalog-data');
    if (embedded) {
      try {
        state.items = normalizeItems(JSON.parse(embedded.textContent));
        if (!state.items.length) throw new Error('empty catalog');
        if (staticFallbackEl) staticFallbackEl.hidden = true;
        render();
        return;
      } catch (error) { /* Fall back to the canonical JSON and static links. */ }
    }

    if (typeof window.fetch !== "function") {
      showLoadError("当前浏览器不支持 fetch");
      return;
    }

    window.fetch("./catalog.json", { cache: "no-cache" })
      .then(function (resp) {
        if (!resp.ok) {
          throw new Error("HTTP " + resp.status);
        }
        return resp.json();
      })
      .then(function (data) {
        var normalized = normalizeItems(data);
        if (!normalized.length) {
          throw new Error("catalog.json 内容为空或格式无效");
        }
        state.items = normalized;
        if (staticFallbackEl) staticFallbackEl.hidden = true;
        render();
      })
      .catch(function (err) {
        showLoadError(err && err.message ? err.message : "读取失败");
      });
  }

  function bindEvents() {
    if (searchInputEl) {
      searchInputEl.addEventListener("input", function () {
        state.query = searchInputEl.value;
        renderGroups(filterItems());
      });
      searchInputEl.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && state.query) {
          e.preventDefault();
          state.query = "";
          searchInputEl.value = "";
          renderGroups(filterItems());
        }
      });
    }

    if (clearIconBtn) {
      clearIconBtn.addEventListener("click", function () {
        state.query = "";
        if (searchInputEl) {
          searchInputEl.value = "";
          searchInputEl.focus();
        }
        renderGroups(filterItems());
      });
    }

    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", function () {
        clearFilters(false);
      });
    }

    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", function () {
        clearFilters(true);
      });
    }

    if (retryLoadBtn) {
      retryLoadBtn.addEventListener("click", function () {
        loadCatalog();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindEvents();
    loadCatalog();
  });
})();
