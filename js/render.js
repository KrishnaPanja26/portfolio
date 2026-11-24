/* Builds the page from content.js. You normally don't need to edit this file. */
(function () {
  "use strict";
  const P = PORTFOLIO;
  const app = document.getElementById("app");
  const credits = [];
  let figureNo = 0;

  const esc = (s) => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const attr = (s) => esc(String(s).replace(/<[^>]+>/g, ""));

  function math(tex) {
    if (window.katex) {
      return katex.renderToString(tex, { displayMode: true, throwOnError: false });
    }
    return `<code>${esc(tex)}</code>`;
  }

  function highlightMatlab(src) {
    const kw = /\b(classdef|properties|methods|function|end|if|else|elseif|for|while|return)\b/g;
    return src.split("\n").map((line) => {
      const i = line.indexOf("%");
      const code = i >= 0 ? line.slice(0, i) : line;
      const comment = i >= 0 ? line.slice(i) : "";
      return esc(code).replace(kw, '<span class="kw">$1</span>') +
        (comment ? `<span class="cm">${esc(comment)}</span>` : "");
    }).join("\n");
  }

  function figure(img, cls) {
    figureNo += 1;
    const id = `fig-${figureNo}`;
    if (img.credit) credits.push({ ...img, id });
    const credit = img.credit
      ? `<span class="credit">Source: ${img.creditUrl
          ? `<a href="${esc(img.creditUrl)}" target="_blank" rel="noopener">${img.credit}</a>`
          : img.credit}</span>`
      : "";
    return `
      <figure class="${cls || ""}${img.wide ? " wide" : ""}" id="${id}">
        <button class="frame" type="button" data-zoom="${esc(img.src)}" data-caption="${attr(img.caption || "")}"
                aria-label="Enlarge: ${attr(img.caption || "image")}">
          <img src="${esc(img.src)}" alt="${attr(img.caption || "")}" loading="lazy">
        </button>
        ${img.caption || credit ? `<figcaption>${img.caption || ""}${credit}</figcaption>` : ""}
      </figure>`;
  }

  function blocks(list) {
    return (list || []).map((b) => {
      if (typeof b === "string") return `<p>${b}</p>`;
      if (b.heading) return `<h4>${b.heading}</h4>`;
      if (b.list) return `<ul>${b.list.map((i) => `<li>${i}</li>`).join("")}</ul>`;
      if (b.numbered) return `<ol class="numbered">${b.numbered.map((i) => `<li>${i}</li>`).join("")}</ol>`;
      if (b.math) return `<div class="math">${math(b.math)}</div>`;
      if (b.note) return `<p class="note">${b.note}</p>`;
      if (b.table) return `<table class="kv"><tbody>${b.table.map(([k, v]) =>
        `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("")}</tbody></table>`;
      if (b.code) return `<div class="code"><div class="code-lang">${esc(b.lang || "")}</div>` +
        `<pre><code>${(b.lang || "").toLowerCase() === "matlab" ? highlightMatlab(b.code) : esc(b.code)}</code></pre></div>`;
      if (b.image) return figure(b.image, "single");
      if (b.legend) return `<ul class="legend">${b.legend.map((l) =>
        `<li><span class="swatch" style="background:${esc(l.color)}"></span><span><b>${l.label}:</b> ${l.text}</span></li>`).join("")}</ul>`;
      if (b.flow) return `
        <figure class="flow">
          ${b.start ? `<p class="flow-start">${b.start}</p>` : ""}
          <ol>${b.flow.map((s) => `<li>${s}</li>`).join("")}</ol>
          ${b.loop ? `<p class="flow-loop">${b.loop}</p>` : ""}
          ${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}
        </figure>`;
      return "";
    }).join("");
  }

  function gallery(images) {
    if (!images || !images.length) return "";
    const units = images.reduce((n, i) => n + (i.wide ? 2 : 1), 0);
    const cols = Math.min(units, 3);
    return `<div class="gallery cols-${cols}">${images.map((i) => figure(i)).join("")}</div>`;
  }

  function titleBlock(facts) {
    if (!facts || !facts.length) return "";
    return `<dl class="title-block">${facts.map(([k, v]) =>
      `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
  }

  // Position numbers run across all sections, like a parts list.
  const all = [];
  P.sections.forEach((s) => (s.projects || []).forEach((p) => all.push({ p, s })));
  all.forEach((x, i) => { x.p._pos = i + 1; x.p.id = x.p.id || `project-${i + 1}`; });

  function project(p) {
    // build in page order so figure numbers follow the page
    const summary = p.summary ? `<div class="prose summary">${blocks(p.summary)}</div>` : "";
    const pics = gallery(p.images);
    const body = p.body ? `<div class="prose body">${blocks(p.body)}</div>` : "";
    const method = p.method && p.method.length ? `
      <details class="method">
        <summary><span class="open-label">${p.methodLabel || "Read the full method"}</span><span class="close-label">${p.methodCloseLabel || "Hide the method"}</span>
          <span class="count">${p.method.length} steps</span></summary>
        <ol class="steps">${p.method.map((st) => `
          <li><h4 class="step-title">${st.title}</h4>${blocks(st.body)}</li>`).join("")}
        </ol>
      </details>` : "";
    return `
      <article class="project" id="${esc(p.id)}">
        <header class="project-head">
          <div class="project-title">
            <span class="balloon" aria-hidden="true">${p._pos}</span>
            <div>
              <h3>${p.title}</h3>
              ${p.subtitle ? `<p class="subtitle">${p.subtitle}</p>` : ""}
            </div>
          </div>
          ${titleBlock(p.facts)}
        </header>
        ${summary}
        ${pics}
        ${body}
        ${method}
      </article>`;
  }

  function section(s) {
    const skills = s.skills && s.skills.length
      ? `<div class="skills"><h4>CAD skills</h4><ul>${s.skills.map((k) => `<li>${k}</li>`).join("")}</ul></div>` : "";
    return `
      <section class="section" id="${esc(s.id)}" aria-labelledby="${esc(s.id)}-title">
        <div class="section-head">
          <h2 id="${esc(s.id)}-title">${s.title}</h2>
          ${s.intro && s.intro.length ? `<div class="prose">${blocks(s.intro)}</div>` : ""}
          ${skills}
        </div>
        ${(s.projects || []).map(project).join("")}
        ${entries(s.entries)}
      </section>`;
  }

  // Simple dated list, used for Education
  function entries(list) {
    if (!list || !list.length) return "";
    return `<ol class="entries">${list.map((e) => `
      <li>
        <p class="entry-dates">${e.dates || ""}</p>
        <div class="entry-main">
          <h3>${e.title}</h3>
          ${e.place ? `<p class="entry-place">${e.place}</p>` : ""}
          ${e.body ? `<div class="prose">${blocks(e.body)}</div>` : ""}
        </div>
      </li>`).join("")}
    </ol>`;
  }

  // Message box (Web3Forms). Hidden until an access key is set in content.js.
  function messageForm() {
    const f = person.contactForm;
    if (!f || !f.accessKey) return "";
    return `
      <form class="message-form" novalidate>
        <h3>Send me a message</h3>
        <div class="field">
          <label for="mf-name">Your name</label>
          <input id="mf-name" name="name" type="text" autocomplete="name" required>
        </div>
        <div class="field">
          <label for="mf-email">Your email</label>
          <input id="mf-email" name="email" type="email" autocomplete="email" required>
        </div>
        <div class="field">
          <label for="mf-message">Message</label>
          <textarea id="mf-message" name="message" rows="6" required></textarea>
        </div>
        <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <button class="btn primary" type="submit">Send message</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p class="form-note">Your message goes straight to my inbox through Web3Forms. I only use your details to reply to you.</p>
      </form>`;
  }

  const person = P.person;
  const contact = [
    person.email && `<a class="btn primary" href="mailto:${esc(person.email)}">Email ${esc(person.email)}</a>`,
    person.linkedin && `<a class="btn" href="${esc(person.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`,
    person.phone && `<a class="btn" href="tel:${esc(person.phone.replace(/\s+/g, ""))}">${esc(person.phone)}</a>`,
  ].filter(Boolean).join("");
  const form = messageForm();

  const partsList = `
    <div class="parts">
      <table>
        <caption>Projects on this page</caption>
        <thead><tr><th scope="col">Pos.</th><th class="thumb" aria-hidden="true"></th><th scope="col">Project</th><th scope="col">Software</th></tr></thead>
        <tbody>${all.map(({ p }) => `
          <tr>
            <td><span class="balloon small">${p._pos}</span></td>
            <td class="thumb">${p.thumb || (p.images && p.images[0]) ? `<img src="${esc(p.thumb || p.images[0].src)}" alt="">` : ""}</td>
            <td><a href="#${esc(p.id)}">${p.short || p.title}</a></td>
            <td class="sw">${p.software || ""}</td>
          </tr>`).join("")}
        </tbody>
      </table>
    </div>`;

  const nav = P.sections.map((s) => `<a href="#${esc(s.id)}">${s.title}</a>`).join("") + `<a href="#contact">Contact</a>`;

  const body = `
    <header class="topbar">
      <a class="brand" href="#top">${esc(person.name)}</a>
      <nav aria-label="Sections">${nav}</nav>
    </header>
    <main id="top">
      <section class="hero">
        <div class="hero-text">
          <h1>${esc(person.name)}</h1>
          <p class="role">${person.title}</p>
          <p class="intro">${person.intro}</p>
          <div class="contact-row">${contact}</div>
        </div>
        ${partsList}
      </section>
      ${P.sections.map(section).join("")}
    </main>
    <footer class="footer" id="contact">
      <div class="footer-contact${form ? " has-form" : ""}">
        <div>
          <h2>Contact</h2>
          <p class="contact-text">${form
            ? "Write to me with the form, or reach me by email or on LinkedIn."
            : "Reach me by email or on LinkedIn."}</p>
          <div class="contact-row">${contact}</div>
        </div>
        ${form}
      </div>
      ${credits.length ? `
      <div class="credits">
        <h3>Image credits</h3>
        <ul>${credits.map((c) => `<li><a href="#${c.id}">${c.caption}</a>: ${c.creditUrl
          ? `<a href="${esc(c.creditUrl)}" target="_blank" rel="noopener">${c.credit}</a>` : c.credit}</li>`).join("")}</ul>
      </div>` : ""}
      <p class="small">© ${new Date().getFullYear()} ${esc(person.name)}</p>
    </footer>
    <dialog class="zoom" aria-label="Enlarged image">
      <form method="dialog"><button class="close" type="submit">Close</button></form>
      <img alt="">
      <p class="zoom-caption"></p>
    </dialog>`;

  // credits are collected while building, so build the page first, then insert it
  app.innerHTML = body;
  document.title = `${person.name}, ${person.title.replace(/<[^>]+>/g, "")}`;

  // Image zoom
  const dlg = app.querySelector("dialog.zoom");
  app.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-zoom]");
    if (btn && dlg.showModal) {
      dlg.querySelector("img").src = btn.dataset.zoom;
      dlg.querySelector("img").alt = btn.dataset.caption;
      dlg.querySelector(".zoom-caption").textContent = btn.dataset.caption;
      dlg.showModal();
    }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });

  // Message box: send to Web3Forms and show the result on the page
  const mf = app.querySelector(".message-form");
  if (mf) {
    const status = mf.querySelector(".form-status");
    const button = mf.querySelector("button[type=submit]");
    mf.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form-status";
      if (!mf.checkValidity()) {
        const bad = mf.querySelector(":invalid");
        status.textContent = bad && bad.type === "email"
          ? "Enter a valid email address so I can reply."
          : "Fill in your name, email and message.";
        status.classList.add("error");
        if (bad) bad.focus();
        return;
      }
      const data = Object.fromEntries(new FormData(mf));
      if (data.botcheck) return;            // filled in by a spam bot
      delete data.botcheck;
      data.access_key = person.contactForm.accessKey;
      data.subject = person.contactForm.subject || "New message from your portfolio website";
      data.from_name = "Portfolio website";
      button.disabled = true;
      status.textContent = "Sending…";
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const json = await res.json().catch(() => ({}));
        if (!res.ok || !json.success) throw new Error(json.message || res.status);
        mf.reset();
        status.textContent = "Message sent. Thank you, I'll reply by email.";
        status.classList.add("ok");
      } catch (err) {
        status.textContent = `Your message couldn't be sent. Please email me at ${person.email || "the address above"}.`;
        status.classList.add("error");
      } finally {
        button.disabled = false;
      }
    });
  }

  // The page is built by script, so jump to a #link after building it
  if (location.hash) {
    const t = document.querySelector(location.hash);
    if (t) t.scrollIntoView();
  }
})();
