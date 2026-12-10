// Render konten dari data.js
(function () {
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // HERO
  $("#hero-name").textContent = PROFILE.name;
  $("#hero-title").textContent = PROFILE.title;
  $("#hero-tagline").textContent = PROFILE.tagline;
  $("#hero-photo").src = PROFILE.photo;
  $("#stats").innerHTML = PROFILE.stats
    .map((s) => `<div class="stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`)
    .join("");

  // ABOUT
  $("#summary").textContent = PROFILE.summary;
  $("#education").innerHTML = EDUCATION.map(
    (e) => `<div class="edu-item"><span class="mono">🎓 ${esc(e.year)}</span><div><strong>${esc(e.degree)}</strong><br>${esc(e.school)}</div></div>`
  ).join("");

  // PROJECTS
  $("#projects-grid").innerHTML = PROJECTS.map(
    (p, i) => `
    <article class="card reveal">
      <button class="card-img ${p.portrait ? "portrait" : ""}" data-idx="${i}" aria-label="Perbesar ${esc(p.title)}">
        <img src="${esc(p.img)}" alt="${esc(p.title)}" loading="lazy" />
        <span class="zoom">⤢</span>
      </button>
      <div class="card-body">
        <p class="org mono">${esc(p.org)}</p>
        <h4>${esc(p.title)}</h4>
        <p>${esc(p.desc)}</p>
        <div class="tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
      </div>
    </article>`
  ).join("");

  // EXPERIENCE
  $("#timeline").innerHTML = EXPERIENCE.map(
    (x) => `
    <div class="tl-item reveal">
      <div class="tl-dot"></div>
      <div class="tl-content">
        <p class="period mono">${esc(x.period)}</p>
        <h4>${esc(x.role)}</h4>
        <p class="company">${esc(x.company)} · ${esc(x.place)}</p>
        <ul>${x.points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        ${
          x.achievements
            ? `<div class="achieve"><p class="mono">★ Pencapaian</p><ul>${x.achievements
                .map((t) => `<li>${esc(t)}</li>`)
                .join("")}</ul></div>`
            : ""
        }
      </div>
    </div>`
  ).join("");

  // SKILLS
  $("#skills-grid").innerHTML = SKILLS.map(
    (g) => `
    <div class="skill-group reveal">
      <h4>${esc(g.group)}</h4>
      <div class="chips">${g.items.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
    </div>`
  ).join("");

  // CERTIFICATIONS
  $("#certs-list").innerHTML = CERTIFICATIONS.map(
    (c) => `<li class="reveal"><span class="mono year">${c.year}</span><span class="cname">${esc(c.name)}</span><span class="by">${esc(c.by)}</span></li>`
  ).join("");

  // CONTACT
  const links = [];
  if (PROFILE.email) links.push(`<a class="btn" href="mailto:${esc(PROFILE.email)}">✉ ${esc(PROFILE.email)}</a>`);
  if (PROFILE.phone) {
    const wa = PROFILE.phone.replace(/\D/g, "").replace(/^0/, "62");
    links.push(`<a class="btn btn-ghost" href="https://wa.me/${wa}" target="_blank" rel="noopener">WhatsApp</a>`);
  }
  if (PROFILE.linkedin) links.push(`<a class="btn btn-ghost" href="${esc(PROFILE.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>`);
  if (PROFILE.github) links.push(`<a class="btn btn-ghost" href="${esc(PROFILE.github)}" target="_blank" rel="noopener">GitHub</a>`);
  if (PROFILE.cv) links.push(`<a class="btn btn-ghost" href="${esc(PROFILE.cv)}" download>⬇ Download CV</a>`);
  links.push(`<span class="loc">📍 ${esc(PROFILE.location)}</span>`);
  $("#contact-links").innerHTML = links.join("");

  $("#year").textContent = new Date().getFullYear();

  // NAV mobile
  const toggle = $(".nav-toggle");
  const nav = $(".nav-links");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
  });
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => nav.classList.remove("open")));

  // LIGHTBOX
  const lb = $("#lightbox");
  const openLb = (i) => {
    const p = PROJECTS[i];
    $("#lb-img").src = p.img;
    $("#lb-img").alt = p.title;
    $("#lb-cap").textContent = `${p.title} — ${p.org}`;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  };
  const closeLb = () => {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  };
  document.querySelectorAll(".card-img").forEach((b) => b.addEventListener("click", () => openLb(+b.dataset.idx)));
  lb.addEventListener("click", (e) => { if (e.target !== $("#lb-img")) closeLb(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLb(); });

  // Reveal on scroll
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }
})();
