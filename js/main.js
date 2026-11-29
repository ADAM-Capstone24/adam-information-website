/* Shared behavior for every page. Content lives in js/data.js. */
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    // Turns blocks into HTML. A { heading } block starts a collapsible section.
  const renderBlock = (b, alt) =>
    b.pdf ? `<div class="pdf"><button type="button" class="pdf-btn" data-src="${esc(b.pdf)}" data-title="${esc(b.title || "PDF")}">View ${esc(b.title || "PDF")}</button><a class="pdf-open" href="${esc(b.pdf)}" target="_blank" rel="noopener">Open in new tab</a></div>` :
    b.list ? `<ul>${b.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` :
    b.image ? `<figure><img loading="lazy" src="${esc(b.image)}" alt="${esc(b.alt || b.caption || alt)}">${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>` :
    b.video ? `<figure><video controls preload="metadata" playsinline${b.poster ? ` poster="${esc(b.poster)}"` : ""} src="${esc(b.video)}"></video>${b.caption ? `<figcaption>${esc(b.caption)}</figcaption>` : ""}</figure>` :
    `<p>${esc(b.text || "")}</p>`;
  const renderBlocks = (blocks = [], alt = "") => {
    let html = "", open = false;
    blocks.forEach((b) => {
      if (b.heading) {
        if (open) html += "</div></details>";
        html += `<details class="acc"${b.open ? " open" : ""}><summary>${esc(b.heading)}</summary><div class="acc-body">`;
        open = true;
      } else html += renderBlock(b, alt);
    });
    return html + (open ? "</div></details>" : "");
  };
    // PDFs load only when their button is clicked
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".pdf-btn");
    if (!btn) return;
    const f = document.createElement("iframe");
    f.src = btn.dataset.src;
    f.title = btn.dataset.title;
    f.className = "pdf-frame";
    btn.parentNode.insertBefore(f, btn);
    btn.remove();
  });
  const here = location.pathname.split("/").pop() || "index.html";

  // Header
  $("#site-header").innerHTML =
    `<nav><a class="logo" href="index.html">${esc(SITE.name)}</a><ul>` +
      NAV.map((n) => `<li><a class="l${n.href === here ? " on" : ""}" style="--c:var(${n.color})" href="${n.href}"${n.href.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(n.label)}</a></li>`).join("") +
    `</ul></nav>`;

  // Sponsor banner (list is repeated twice for a seamless loop)
  const item = (s, dup) =>
    `<li${dup ? ' class="dup" aria-hidden="true"' : ""}><a href="${esc(s.url)}" ${dup ? 'tabindex="-1"' : ""} target="_blank" rel="noopener">` +
    (s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}">` : esc(s.name)) + `</a></li>`;
  const sp = $("#sponsors");
  if (sp && SPONSORS.length) {
    sp.innerHTML = `<h2>Thank you to our partners</h2><div class="marquee"><ul class="track" id="track">` +
      SPONSORS.map((s) => item(s, false)).join("") + SPONSORS.map((s) => item(s, true)).join("") + `</ul></div>`;
    const t = $("#track");
    t.style.setProperty("--dur", Math.max(10, (t.scrollWidth / 2) / SPONSOR_SPEED) + "s");
  }

  // Footer
  $("#site-footer").textContent = SITE.footer;

  // Home: contour lines
  const topo = $("#topo");
  if (topo) {
    let d = "";
    [[260, 260, 9], [900, 200, 7], [1000, 640, 8], [220, 640, 6]].forEach(([cx, cy, n], k) => {
      for (let i = 1; i <= n; i++) {
        const r = i * 34 + 10, pts = [];
        for (let a = 0; a <= 64; a++) {
          const t = (a / 64) * 6.2832, w = 1 + 0.22 * Math.sin(3 * t + k + i * 0.12) + 0.12 * Math.sin(5 * t + k * 2);
          pts.push((cx + Math.cos(t) * r * w * 1.3).toFixed(1) + " " + (cy + Math.sin(t) * r * w).toFixed(1));
        }
        d += `<path pathLength="1" style="animation-delay:${(k * 0.25 + i * 0.08).toFixed(2)}s" d="M${pts.join("L")}Z"/>`;
      }
    });
    topo.innerHTML = d;
  }

  // Project: parts list
  const pl = $("#plist"), pd = $("#pdetail");
  if (pl && pd) {
    const pick = (i) => {
      const p = PARTS[i];
      pd.style.setProperty("--c", `var(${p.color})`);
      pd.innerHTML = `<h3>${esc(p.name)}</h3>` +
        (p.text ? `<p>${esc(p.text)}</p>` : "") +
        (p.photos ? `<div class="pgallery">${p.photos.map((src) => `<img src="${esc(src)}" alt="${esc(p.name)}">`).join("")}</div>` : "") +
        renderBlocks(p.blocks, p.name) +
        (p.detail ? `<small>${esc(p.detail)}</small>` : "");
      [...pl.children].forEach((b, j) => b.setAttribute("aria-selected", j === i));
    };
    PARTS.forEach((p, i) => {
      const b = document.createElement("button");
      b.setAttribute("role", "tab");
      if (p.image) {
        b.classList.add("has-img");
        b.innerHTML = `<img src="${esc(p.image)}" alt=""><span>${esc(p.name)}</span>`;
      } else {
        b.textContent = p.name;
      }
      b.style.setProperty("--c", `var(${p.color})`);
      b.onclick = () => pick(i);
      pl.appendChild(b);
    });
    pick(0);
  }

  // Mission
  const mis = $("#mission");
  if (mis && typeof MISSION !== "undefined") {
    const fig = (s) => s.image ? `<figure class="mfig"><img loading="lazy" src="${esc(s.image)}" alt="${esc(s.caption || s.title)}">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure>` : "";
    const body = (s) =>
      (s.text || []).map((t) => `<p>${esc(t)}</p>`).join("") +
      (s.list ? `<ul class="mlist">${s.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : "") +
      (s.link ? `<p><a class="btn" href="${esc(s.link.href)}">${esc(s.link.label)}</a></p>` : "");
    mis.innerHTML = `<p class="mission-statement">${esc(MISSION.statement)}</p>` +
      MISSION.sections.map((s) => `<section class="mission">` +
        `<h2 class="sub">${esc(s.title)}</h2>` +
        (s.image ? `<div class="msplit"><div>${body(s)}</div>${fig(s)}</div>` : body(s)) +
        (s.cards ? `<div class="mission-grid">${s.cards.map((c) => `<div class="mcard"><h3>${esc(c.title)}</h3>` +
          (c.list ? `<ul>${c.list.map((li) => `<li>${esc(li)}</li>`).join("")}</ul>` : `<p>${esc(c.text || "")}</p>`) + `</div>`).join("")}</div>` : "") +
        `</section>`).join("");
  }

  // Design log
  const log = $("#log-list");
  if (log) log.innerHTML = LOG.map((e) =>
    `<li><details class="acc log-acc"${e.open ? " open" : ""}><summary><span>${esc(e.title)}</span></summary><div class="acc-body">` +
    (e.text ? `<p>${esc(e.text)}</p>` : "") + renderBlocks(e.blocks, e.title) + `</div></details></li>`).join("");

  // // Design log
  // const log = $("#log-list");
  // if (log) log.innerHTML = LOG.map((e) => `<li><time>${esc(e.date)}</time><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></li>`).join("");

  // About
  const team = $("#team-grid");
  if (team) team.innerHTML = TEAM.map((m) =>
    `<div class="person" style="--c:var(${m.color})"><div class="ph">${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}">` : esc(m.name.charAt(0))}</div><h3>${esc(m.name)}</h3><p>${esc(m.role)}</p></div>`).join("");

  // Contact
  const mail = $("#mail");
  if (mail) { mail.href = "mailto:" + SITE.email; mail.textContent = SITE.email; }
})();
