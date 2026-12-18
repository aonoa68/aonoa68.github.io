(() => {
  "use strict";

  const data = window.MUSEUM || {};
  const items = Array.isArray(data.items) ? data.items : [];
  const exhibits = new Map(items.map(item => [item.id, item]));
  const types = new Set(items.map(item => item.category).filter(Boolean));
  const categoryOrder = ["系統樹", "ネットワーク", "地図", "統計図", "モデル図"];
  const categories = [...categoryOrder.filter(type => types.has(type)), ...[...types].filter(type => !categoryOrder.includes(type))];
  const categoryColors = ["#d4decc", "#d5dfe4", "#e8d9c0", "#ddd6e4", "#e2d9d1"];
  const byId = id => document.getElementById(id);
  const figureDialog = byId("figure-dialog");
  const aboutDialog = byId("about-dialog");
  const zoomDialog = byId("zoom-dialog");
  const zoomStage = byId("zoom-stage");
  const zoomImage = byId("zoom-image");
  const zoomSteps = [1, 1.5, 2, 3, 4, 6];
  let zoomIndex = 0;
  let currentItem;
  let selectedCategory = "";
  let selectedSource = "";
  const sourceLabels = new Map();
  for (const item of items) {
    for (const source of [item, ...(item.otherSources || [])]) {
      if (source.sourceType && source.sourceLabel) sourceLabels.set(source.sourceType, source.sourceLabel);
    }
  }
  const sourceSelect = byId("source-filter");
  const filterReset = byId("filter-reset");
  let previousTrigger;
  const tourGroups = new Map();
  for (const item of items) {
    const studyKey = item.doi || item.paperTitle || item.study || item.id;
    if (!tourGroups.has(studyKey)) tourGroups.set(studyKey, []);
    tourGroups.get(studyKey).push(item);
  }
  const orderedGroups = [...tourGroups.values()].sort(([a], [b]) =>
    a.year - b.year || (a.publishedMonth || 0) - (b.publishedMonth || 0) || a.study.localeCompare(b.study, "ja"));
  const figOrder = new Intl.Collator("ja", {numeric: true});
  for (const group of orderedGroups) group.sort((a, b) => figOrder.compare(a.fig || "", b.fig || ""));
  const tourItems = orderedGroups.flat();
  const tourPositions = new Map(tourItems.map((item, index) => [item.id, index]));
  const tour = byId("tour");
  const selection = byId("selection");
  const galleryHero = document.querySelector("main > .hero");
  const collection = byId("collection");
  const pageTitle = document.title;
  let tourVisible = false;
  let selectionVisible = false;

  function el(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined && value !== null) node.textContent = value;
    return node;
  }
  function icon(name) {
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    const use = document.createElementNS(ns, "use");
    use.setAttribute("href", "#" + name);
    svg.setAttribute("aria-hidden", "true");
    svg.append(use);
    return svg;
  }
  function expandIcon() {
    const circle = el("span", "frame-icon");
    circle.append(icon("expand"));
    return circle;
  }
  function imageFor(item, thumbnail, important = false) {
    const img = el("img");
    img.alt = item.alt || item.title;
    img.src = thumbnail && item.thumb ? item.thumb : item.image;
    img.decoding = "async";
    if (important) img.fetchPriority = "high";
    else if (thumbnail) img.loading = "lazy";
    return img;
  }
  function address(item) { return "#figure/" + encodeURIComponent(item.id); }
  function itemColor(item) {
    if (item.tint && CSS.supports("color", item.tint)) return item.tint;
    return categoryColors[Math.max(0, categories.indexOf(item.category)) % categoryColors.length];
  }
  function appendFeature(primary) {
    const mount = el("div", "feature-pair");
    const companion = exhibits.get(data.companion);
    for (const item of [companion, primary].filter(Boolean)) {
      const link = el("a", "feature-print");
      link.href = address(item);
      link.setAttribute("aria-label", "注目の図版「" + item.title + "」を開く");
      const surface = el("div", "feature-paper");
      surface.append(imageFor(item, true, true));
      const caption = el("div", "print-caption");
      caption.append(el("span", "print-stamp", [item.year, item.fig].join("  /  ")),
        el("span", "print-title", item.shortTitle || item.title));
      link.append(surface, caption);
      mount.append(link);
    }
    byId("featured").append(mount);
  }
  function displaySource(item) {
    if (!selectedSource || item.sourceType === selectedSource) return item;
    return item.otherSources?.find(source => source.sourceType === selectedSource);
  }
  function cardFor(item, source = item, href = address(item)) {
    const article = el("article");
    const link = el("a", "card");
    link.href = href;
    link.setAttribute("aria-label", "「" + item.title + "」の展示を見る");
    const mat = el("div", "card-mat");
    mat.style.setProperty("--mat", itemColor(item));
    mat.append(imageFor(item, true), expandIcon());
    const meta = el("div", "card-meta");
    meta.append(el("span", "", [source.sourceLabel, item.category, source.fig].filter(Boolean).join("  ·  ")));
    if (source.year) meta.append(el("time", "", source.year));
    link.append(mat, meta, el("h3", "", item.title));
    if (item.summary) link.append(el("p", "card-summary", item.summary));
    article.append(link);
    return article;
  }
  function collectionAddress() {
    const source = selectedSource ? "/" + encodeURIComponent(selectedSource) : "";
    const query = selectedCategory ? "?" + new URLSearchParams({figure: selectedCategory}) : "";
    return "#collection" + source + query;
  }
  function renderGallery(announce = false) {
    const fromSource = selectedSource ? tourItems.filter(displaySource) : items;
    const visible = selectedCategory ? fromSource.filter(item => item.category === selectedCategory) : fromSource;
    byId("gallery").replaceChildren(...visible.map(item => cardFor(item, displaySource(item))));
    if (!visible.length) byId("gallery").append(el("p", "gallery-empty", "この条件に該当する図版はありません。"));
    sourceSelect.value = selectedSource;
    for (const button of byId("filters").children) {
      const category = button.dataset.category;
      const count = category ? fromSource.filter(item => item.category === category).length : fromSource.length;
      button.lastElementChild.textContent = count;
      button.setAttribute("aria-pressed", String(category === selectedCategory));
    }
    const filtered = Boolean(selectedCategory || selectedSource);
    filterReset.hidden = !filtered;
    const total = byId("total");
    if (filtered) total.replaceChildren(el("strong", "", visible.length), " 点を表示（全" + items.length + "点）");
    else total.replaceChildren("全 ", el("strong", "", items.length), " 点");
    if (announce) {
      const conditions = [sourceLabels.get(selectedSource), selectedCategory].filter(Boolean).join("・");
      byId("filter-result").textContent = (conditions || "すべての図版") + "、" + visible.length + "点を表示しています。";
    }
  }
  function changeFilters(source, category) {
    selectedSource = source;
    selectedCategory = category;
    renderGallery(true);
    const hash = collectionAddress();
    if (location.hash !== hash) history.pushState(null, "", hash);
  }
  function buildGallery() {
    const sources = [...sourceLabels].sort(([,a], [,b]) => (a || "").localeCompare(b || "", "ja"));
    for (const [value, label] of sources) {
      const option = el("option", "", label);
      option.value = value;
      sourceSelect.append(option);
    }
    sourceSelect.addEventListener("change", () => changeFilters(sourceSelect.value, selectedCategory));
    filterReset.addEventListener("click", () => {
      changeFilters("", "");
      sourceSelect.focus({preventScroll: true});
    });
    for (const category of ["", ...categories]) {
      const button = el("button", "filter", category || "すべて");
      button.type = "button";
      button.dataset.category = category;
      button.append(el("span"));
      button.addEventListener("click", () => changeFilters(selectedSource, category));
      byId("filters").append(button);
    }
    renderGallery();
  }

  function selectionAddress(item) { return "#selection/" + encodeURIComponent(item.id); }
  function buildSelection() {
    const chosen = (data.selection || []).map(id => exhibits.get(id)).filter(Boolean);
    byId("selection-gallery").replaceChildren(...chosen.map(item => cardFor(item, item, selectionAddress(item))));
  }

  function tourAddress(item) { return "#tour/" + encodeURIComponent(item.id); }
  function tourDate(item) { return item.year + "年" + (item.publishedMonth ? item.publishedMonth + "月" : ""); }
  function buildTour() {
    const stops = [];
    for (const group of orderedGroups) {
      const first = group[0];
      const stop = el("li", "tour-stop");
      const link = el("a");
      link.href = tourAddress(first);
      const copy = el("div", "tour-stop-copy");
      copy.append(el("span", "tour-date", [tourDate(first), first.sourceLabel].filter(Boolean).join("　·　")), el("h3", "", first.study),
        el("p", "", first.tourNote || first.summary), el("span", "tour-range", group.length + "点をめぐる"));
      const image = imageFor(first, true);
      image.alt = "";
      link.append(image, copy);
      stop.append(link);
      stops.push(stop);
    }
    byId("tour-stops").replaceChildren(...stops);
    if (tourItems.length) byId("tour-start").href = tourAddress(tourItems[0]);
    else byId("tour-start").hidden = true;
  }

  const routeControls = el("nav", "tour-controls");
  routeControls.setAttribute("aria-label", "年代順の展示を移動");
  const progress = el("div", "tour-progress");
  progress.setAttribute("aria-live", "polite");
  progress.setAttribute("aria-atomic", "true");
  const actions = el("div", "tour-actions");
  routeControls.append(progress, actions);
  routeControls.hidden = true;
  figureDialog.querySelector(".dialog-bar").after(routeControls);

  function updateTourControls(item) {
    const index = tourPositions.get(item.id);
    const earlier = tourItems[index - 1];
    const later = tourItems[index + 1];
    progress.textContent = (index + 1) + " / " + tourItems.length + "　" + tourDate(item) + "・" + item.study;
    const prev = el(earlier ? "a" : "button", "tour-prev", "前の図");
    if (earlier) {
      prev.href = tourAddress(earlier);
      prev.setAttribute("aria-label", "前の図「" + earlier.title + "」");
    } else {
      prev.type = "button";
      prev.disabled = true;
    }
    const next = el("a", "tour-next", later ? "次の図" : "鑑賞を終えて年表へ");
    next.href = later ? tourAddress(later) : "#tour";
    if (later) next.setAttribute("aria-label", "次の図「" + later.title + "」");
    actions.replaceChildren(prev, next);
  }

  function addSourceLink(parent, label, url) {
    if (!url) return;
    const link = el("a", "source-link", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener";
    parent.append(link);
  }
  function figurePrint(item, matColor, captioned = false) {
    const print = el(captioned ? "figure" : "div", captioned ? "record-panel" : "");
    const mat = el("div", "record-mat");
    mat.style.setProperty("--mat", matColor);
    const imageButton = el("button", "record-image");
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", "「" + item.title + "」を拡大表示");
    imageButton.append(imageFor(item, false));
    imageButton.addEventListener("click", () => openZoom(item));
    mat.append(imageButton);
    const zoomButton = el("button", "inline-btn");
    zoomButton.type = "button";
    zoomButton.append(icon("lens"), "原図を拡大");
    zoomButton.addEventListener("click", () => openZoom(item));
    print.append(mat);
    if (captioned) {
      const caption = el("figcaption", "panel-caption");
      zoomButton.setAttribute("aria-label", "「" + item.title + "」の原図を拡大");
      caption.append(el("span", "", item.title), zoomButton);
      print.append(caption);
    } else print.append(zoomButton);
    return print;
  }

  function recordFor(item) {
    const hasPanels = Boolean(item.panels?.length);
    const layout = el("div", hasPanels ? "record-layout has-panels" : "record-layout");
    const matColor = itemColor(item);
    const left = hasPanels ? el("div", "record-panels") : figurePrint(item, matColor);
    if (hasPanels) {
      for (const panel of item.panels) left.append(figurePrint({...panel, fig: item.fig}, matColor, true));
    }
    const text = el("div", "record-text");
    const header = el("header", "record-header");
    header.append(el("div", "record-meta", [item.sourceLabel, item.category, item.fig, item.year].filter(Boolean).join("　/　")));
    const heading = el("h2", "", item.title);
    heading.id = "figure-heading";
    header.append(heading);
    if (item.summary) header.append(el("p", "record-summary", item.summary));
    if (hasPanels) layout.append(header);
    else text.append(header);
    if (item.reading) {
      const note = el("section", "note");
      note.append(el("h3", "", "図の読み方"));
      const paragraphs = Array.isArray(item.reading) ? item.reading : [item.reading];
      for (const paragraph of paragraphs) note.append(el("p", "", paragraph));
      text.append(note);
    }
    const credit = el("section", "note");
    credit.append(el("h3", "", "出典"));
    if (item.originalCaption) credit.append(el("p", "source-citation", "原図の題「" + item.originalCaption + "」"));
    const authors = Array.isArray(item.authors) ? item.authors.join(", ") : item.authors;
    if (authors) credit.append(el("p", "source-citation", authors));
    if (item.paperTitle || item.study) credit.append(el("p", "source-citation", item.paperTitle || item.study));
    if (item.journal) credit.append(el("p", "source-citation", item.journal));
    const links = el("div", "source-links");
    addSourceLink(links, item.sourceLinkLabel || "原資料を開く", item.doi);
    addSourceLink(links, "図の掲載ページ", item.sourcePageUrl);
    addSourceLink(links, "関連データ", item.dataUrl);
    if (item.relatedPublication) addSourceLink(links, item.relatedPublication.label || "関連文献", item.relatedPublication.url);
    credit.append(links);
    if (item.license) {
      const license = el("div", "license", "図版の利用条件　");
      if (item.licenseUrl) addSourceLink(license, item.license, item.licenseUrl);
      else license.append(item.license);
      credit.append(license);
    }
    text.append(credit);
    if (item.provenance || item.originalFiles?.length) {
      const provenance = el("section", "note");
      provenance.append(el("h3", "", "図版の来歴"));
      if (item.provenance) provenance.append(el("p", "", item.provenance));
      if (item.originalFiles?.length) {
        const files = el("div", "source-links");
        for (const file of item.originalFiles) {
          const link = el("a", "source-link", file.label);
          link.href = file.url;
          link.download = "";
          files.append(link);
        }
        provenance.append(files);
      }
      text.append(provenance);
    }
    for (const source of item.otherSources || []) {
      const citation = el("section", "note");
      citation.append(el("h3", "", "この図を収録した別の資料"));
      const publishingInfo = [source.sourceLabel, source.year && source.year + "年"].filter(Boolean).join("　");
      const authors = Array.isArray(source.authors) ? source.authors.join(", ") : source.authors;
      const location = [source.locationLabel, source.fig].filter(Boolean).join("、");
      for (const line of [publishingInfo, authors, source.paperTitle, source.journal, location].filter(Boolean)) {
        citation.append(el("p", "source-citation", line));
      }
      if (source.sourcePageUrl) addSourceLink(citation, "この資料の掲載ページ", source.sourcePageUrl);
      text.append(citation);
    }
    const related = (item.relatedItems || []).filter(entry => entry.id !== item.id && exhibits.has(entry.id));
    if (related.length) {
      const section = el("section", "note related-figures");
      section.append(el("h3", "", "関連する展示"));
      for (const entry of related) {
        const other = exhibits.get(entry.id);
        const link = el("a", "source-link", entry.label || other.title);
        link.href = selectionVisible ? selectionAddress(other) : address(other);
        section.append(link);
      }
      text.append(section);
    }
    layout.append(left, text);
    return layout;
  }

  function updateZoom(keepCenter = false) {
    if (!zoomDialog.open || !zoomImage.naturalWidth) return;
    const width = zoomStage.clientWidth;
    const height = zoomStage.clientHeight;
    const centerX = (zoomStage.scrollLeft + width / 2) / Math.max(1, zoomStage.scrollWidth);
    const centerY = (zoomStage.scrollTop + height / 2) / Math.max(1, zoomStage.scrollHeight);
    const fit = Math.min((width - 12) / zoomImage.naturalWidth, (height - 12) / zoomImage.naturalHeight);
    zoomImage.style.width = Math.max(1, Math.round(zoomImage.naturalWidth * fit * zoomSteps[zoomIndex])) + "px";
    zoomImage.style.height = "auto";
    if (keepCenter) {
      zoomStage.scrollLeft = centerX * zoomStage.scrollWidth - width / 2;
      zoomStage.scrollTop = centerY * zoomStage.scrollHeight - height / 2;
    }
    byId("zoom-level").textContent = (zoomSteps[zoomIndex] * 100) + "%";
    byId("zoom-in").disabled = zoomIndex === zoomSteps.length - 1;
    byId("zoom-out").disabled = zoomIndex === 0;
  }
  function openZoom(item) {
    zoomIndex = 0;
    zoomImage.alt = item.alt || item.title;
    byId("zoom-title").textContent = [item.fig, item.title].filter(Boolean).join("　");
    zoomDialog.showModal();
    zoomImage.onload = () => updateZoom();
    zoomImage.src = item.image;
    zoomStage.scrollTo(0, 0);
    updateZoom();
  }
  function stepZoom(delta) {
    zoomIndex = Math.min(zoomSteps.length - 1, Math.max(0, zoomIndex + delta));
    updateZoom(true);
  }
  byId("zoom-in").addEventListener("click", () => stepZoom(1));
  byId("zoom-out").addEventListener("click", () => stepZoom(-1));
  byId("zoom-fit").addEventListener("click", () => { zoomIndex = 0; updateZoom(); });
  byId("zoom-close").addEventListener("click", () => zoomDialog.close());
  window.addEventListener("resize", () => updateZoom());

  function syncRoute() {
    const hash = location.hash;
    const collectionRoute = /^#collection(?:\/([a-zA-Z0-9_-]+))?(?:\?(.*))?$/.exec(hash);
    if (collectionRoute || !hash || hash === "#top") {
      const sourceParam = collectionRoute?.[1] || "";
      const figureParam = new URLSearchParams(collectionRoute?.[2] || "").get("figure");
      const source = sourceLabels.has(sourceParam) ? sourceParam : "";
      const category = categories.includes(figureParam) ? figureParam : "";
      if (source !== selectedSource || category !== selectedCategory) {
        selectedSource = source;
        selectedCategory = category;
        renderGallery(true);
      }
    }
    const tourDetail = hash.startsWith("#tour/");
    const selectionDetail = hash.startsWith("#selection/");
    const detail = tourDetail || selectionDetail || hash.startsWith("#figure/");
    let item;
    if (detail) {
      try { item = exhibits.get(decodeURIComponent(hash.slice(hash.indexOf("/") + 1))); }
      catch { item = undefined; }
    }
    const showTour = hash === "#tour" || tourDetail || ((hash === "#about" || item) && history.state?.fromTour);
    const wasTour = tourVisible;
    const wasSelection = selectionVisible;
    selectionVisible = hash === "#selection" || selectionDetail || (hash === "#about" && Boolean(history.state?.fromSelection));
    selection.hidden = !selectionVisible;
    if (selectionVisible) byId("selection-exit").href = collectionAddress();
    tourVisible = Boolean(showTour);
    tour.hidden = !tourVisible;
    galleryHero.hidden = tourVisible || selectionVisible;
    collection.hidden = tourVisible || selectionVisible;
    const skip = document.querySelector(".skip");
    skip.href = selectionVisible ? "#selection" : (tourVisible ? "#tour" : "#collection");
    skip.textContent = selectionVisible ? "選図へ移動" : (tourVisible ? "年代順の展示へ移動" : "収蔵図版へ移動");
    const title = item ? item.title : (selectionVisible ? "かたちで選ぶ六枚" : (tourVisible ? "年代順の展示ルート" : ""));
    document.title = title ? title + "｜インフォグラフィック博物館" : pageTitle;
    if (zoomDialog.open) zoomDialog.close();
    if (!item && figureDialog.open) figureDialog.close();
    if (hash !== "#about" && aboutDialog.open) aboutDialog.close();
    routeControls.hidden = !(tourDetail && item);
    if (item) {
      const focusedAction = document.activeElement?.closest(".tour-next, .tour-prev");
      const jumpingBetweenFigures = figureDialog.open && item !== currentItem;
      if (currentItem !== item || wasSelection !== selectionVisible || !figureDialog.open) byId("record").replaceChildren(recordFor(item));
      currentItem = item;
      if (tourDetail) updateTourControls(item);
      if (!figureDialog.open) figureDialog.showModal();
      else if (focusedAction && tourDetail) {
        const action = actions.querySelector("." + focusedAction.className + ":not(:disabled)");
        (action || byId("figure-close")).focus({preventScroll: true});
      }
      else if (jumpingBetweenFigures) byId("figure-close").focus({preventScroll: true});
      figureDialog.scrollTop = 0;
    } else if (hash === "#about") {
      if (!aboutDialog.open) aboutDialog.showModal();
    } else if (previousTrigger?.isConnected && previousTrigger.getClientRects().length) {
      previousTrigger.focus({preventScroll: true});
      previousTrigger = undefined;
    } else if (selectionVisible) {
      byId("selection-heading").focus({preventScroll: true});
      if (!wasSelection) window.scrollTo({top: 0, behavior: "instant"});
    } else if (tourVisible) {
      byId("tour-heading").focus({preventScroll: true});
      if (!wasTour) window.scrollTo({top: 0, behavior: "instant"});
    } else if (collectionRoute && hash !== "#collection") {
      collection.scrollIntoView({behavior: "instant"});
    } else if (wasTour || wasSelection) {
      const destination = collectionRoute ? collection : byId("top");
      destination.scrollIntoView({behavior: "instant"});
    }
  }
  function closeRoute() {
    if (selectionVisible && history.state?.selectionDepth) {
      history.go(-history.state.selectionDepth);
    } else if (!selectionVisible && history.state?.museumModal) {
      history.back();
    } else {
      const target = selectionVisible ? "#selection" : (tourVisible ? "#tour" : "#collection");
      history.replaceState(null, "", location.pathname + location.search + target);
      syncRoute();
      byId(target.slice(1)).scrollIntoView({behavior: "instant"});
    }
  }
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const hash = link.getAttribute("href") || "";
    if (hash === "#tour" && routeControls.contains(link)) {
      event.preventDefault();
      closeRoute();
      return;
    }
    if ((hash === "#tour" || hash === "#selection") && location.hash === hash) {
      event.preventDefault();
      byId(hash.slice(1) + "-heading").focus();
      return;
    }
    const tourLink = hash.startsWith("#tour/");
    const selectionLink = hash.startsWith("#selection/");
    if (!hash.startsWith("#figure/") && !tourLink && !selectionLink && hash !== "#about") return;
    event.preventDefault();
    const stepping = tourLink && location.hash.startsWith("#tour/") && figureDialog.open;
    if (!stepping && !figureDialog.open) previousTrigger = link;
    if (location.hash !== hash) {
      if (stepping) history.replaceState(history.state, "", hash);
      else {
        const state = {museumModal: true, fromTour: tourVisible, fromSelection: selectionVisible};
        if (selectionVisible) {
          if (location.hash === "#selection") state.selectionDepth = 1;
          else if (history.state?.selectionDepth) state.selectionDepth = history.state.selectionDepth + 1;
        }
        history.pushState(state, "", hash);
      }
    }
    syncRoute();
  });
  window.addEventListener("hashchange", syncRoute);
  byId("figure-close").addEventListener("click", closeRoute);
  byId("about-close").addEventListener("click", closeRoute);
  for (const dialog of [figureDialog, aboutDialog]) {
    dialog.addEventListener("cancel", event => { event.preventDefault(); closeRoute(); });
  }
  for (const dialog of [figureDialog, aboutDialog, zoomDialog]) {
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
        if (dialog === zoomDialog) dialog.close();
        else closeRoute();
      }
    });
  }
  const featuredItem = exhibits.get(data.featured) || items[0];
  if (featuredItem) appendFeature(featuredItem);
  buildGallery();
  buildTour();
  buildSelection();
  syncRoute();
})();
