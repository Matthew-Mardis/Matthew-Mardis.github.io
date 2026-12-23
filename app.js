// Behaviour for the page. Content lives in data.js; this file only builds the DOM from it.
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);

  // Build elements with textContent only, so nothing from data.js is ever parsed as HTML.
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // ---- Static text ----------------------------------------------------------
  $("name").append(el("span", "", S.name[0]), el("span", "", S.name[1]));
  $("headline").textContent = S.headline;
  $("intro").textContent = S.intro;
  $("loc").textContent = S.location;

  const mail = "mailto:" + S.email;
  $("link-email").href = mail;
  $("contact-email").href = mail;
  $("contact-email").textContent = S.email;
  $("link-linkedin").href = S.linkedin;
  $("contact-linkedin").href = S.linkedin;

  // ---- Experience ledger ----------------------------------------------------
  // The filter is not saved: a returning visitor should always start with every role showing.
  let activeTag = "All";

  function buildRow(role) {
    const row = el("div", "row");
    row.dataset.tags = role.tags.join(",");

    const panelId = "panel-" + role.id;
    const btn = el("button", "row-btn");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", panelId);

    const dates = el("span", "dates", role.dates);
    const entry = el("span", "entry");
    entry.append(el("span", "kind", role.kind), el("span", "row-title", role.title));
    const place = el("span", "place", role.place);
    const mark = el("span", "mark", "+");
    mark.setAttribute("aria-hidden", "true");
    btn.append(dates, entry, place, mark);

    const panel = el("div", "panel");
    panel.id = panelId;
    panel.hidden = true;
    const list = el("ul", "bullets");
    role.bullets.forEach((b) => list.append(el("li", "", b)));
    panel.append(list, el("p", "tags", "Kind of work: " + role.tags.join(", ")));

    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      mark.textContent = open ? "+" : "−";
      panel.hidden = open;
      row.classList.toggle("is-open", !open);
    });

    row.append(btn, panel);
    return row;
  }

  const rowsHost = $("rows");
  S.ROLES.forEach((role) => rowsHost.append(buildRow(role)));

  function applyFilter() {
    let shown = 0;
    rowsHost.querySelectorAll(".row").forEach((row) => {
      const match = activeTag === "All" || row.dataset.tags.split(",").includes(activeTag);
      row.hidden = !match;
      if (match) shown += 1;
    });
    $("empty").hidden = shown !== 0;
    $("count").textContent =
      "Showing " + shown + " of " + S.ROLES.length + " roles" + (activeTag === "All" ? "." : " tagged " + activeTag + ".");
    document.querySelectorAll("#filter-buttons button").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.tag === activeTag));
    });
  }

  ["All"].concat(S.TAGS).forEach((tag) => {
    const b = el("button", "chip", tag);
    b.type = "button";
    b.dataset.tag = tag;
    b.addEventListener("click", () => {
      activeTag = tag;
      applyFilter();
    });
    $("filter-buttons").append(b);
  });
  applyFilter();

  // ---- Education ------------------------------------------------------------
  $("edu-when").textContent = S.EDUCATION.when;
  $("edu-school").textContent = S.EDUCATION.school;
  $("edu-detail").textContent = S.EDUCATION.detail;
  S.EDUCATION.lines.forEach((l) => $("edu-lines").append(el("li", "", l)));

  // ---- Skills, projects, outside work --------------------------------------
  S.SKILLS.forEach((g) => {
    const row = el("div", "plain-row");
    row.append(el("span", "dates", g.group), el("p", "", g.items.join(", ")));
    $("skills-list").append(row);
  });

  S.PROJECTS.forEach((p) => {
    const row = el("div", "plain-row");
    const body = el("div");
    body.append(el("p", "row-title", p.title));
    if (p.draft) body.append(el("p", "draft-flag", "DRAFT \u2014 rewrite in my own words"));
    body.append(el("p", "muted", p.text));
    if (p.links) {
      const list = el("ul", "bullets");
      p.links.forEach((l) => {
        const item = el("li");
        const a = el("a", "", l.label);
        a.href = l.href; a.target = "_blank"; a.rel = "noopener";
        item.append(a);
        list.append(item);
      });
      body.append(list);
    }
    if (p.chart) {
      const fig = el("figure", "chart");
      const img = el("img");
      img.src = p.chart.src; img.alt = p.chart.alt; img.loading = "lazy";
      fig.append(img, el("figcaption", "muted", p.chart.caption));
      body.append(fig);
    }
    row.append(el("span", "dates", p.status), body);
    $("projects-list").append(row);
  });

  S.OUTSIDE.forEach((o) => {
    const row = el("div", "plain-row");
    row.append(el("span", "dates", o.title), el("p", "", o.text));
    $("outside-list").append(row);
  });
})();
