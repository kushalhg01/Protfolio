// ============================
// ANIMATED PIXEL BACKGROUND
// ============================
(function () {
  const canvas = document.getElementById("pixel-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width, height, dots;
  const DOT_SPACING = 28;
  const DOT_RADIUS = 1.2;
  const MOUSE_RADIUS = 120;
  const PUSH_FORCE = 60;
  const RETURN_SPEED = 0.08;
  const DOT_COLOR = "rgba(180, 185, 195, 0.55)";

  let mouseX = -9999;
  let mouseY = -9999;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    createDots();
  }

  function createDots() {
    dots = [];
    const cols = Math.ceil(width / DOT_SPACING) + 1;
    const rows = Math.ceil(height / DOT_SPACING) + 1;
    const offsetX = (width - (cols - 1) * DOT_SPACING) / 2;
    const offsetY = (height - (rows - 1) * DOT_SPACING) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const originX = offsetX + c * DOT_SPACING;
        const originY = offsetY + r * DOT_SPACING;
        dots.push({ originX, originY, x: originX, y: originY });
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < dots.length; i++) {
      const dot = dots[i];
      const dx = dot.originX - mouseX;
      const dy = dot.originY - mouseY;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < MOUSE_RADIUS) {
        const angle = Math.atan2(dy, dx);
        const force = (1 - dist / MOUSE_RADIUS) * PUSH_FORCE;
        dot.x += (dot.originX + Math.cos(angle) * force - dot.x) * 0.2;
        dot.y += (dot.originY + Math.sin(angle) * force - dot.y) * 0.2;
      } else {
        dot.x += (dot.originX - dot.x) * RETURN_SPEED;
        dot.y += (dot.originY - dot.y) * RETURN_SPEED;
      }

      ctx.beginPath();
      ctx.arc(dot.x, dot.y, DOT_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = DOT_COLOR;
      ctx.fill();
    }
    requestAnimationFrame(animate);
  }

  window.addEventListener("mousemove", (e) => { mouseX = e.clientX; mouseY = e.clientY; });
  window.addEventListener("mouseleave", () => { mouseX = -9999; mouseY = -9999; });
  window.addEventListener("resize", resize);
  resize();
  animate();
})();

// ============================
// BUILD PAGE FROM CONFIG
// ============================
(function () {
  const config = CONFIG; // from config.js

  // --- Security: HTML Escape Helper to prevent XSS ---
  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  // --- Helper: build logo HTML ---
  function logoHTML(cfg) {
    return `<a href="#hero" class="logo-link"><span class="logo-bracket">&lt;</span>${escapeHtml(cfg.name)}<span class="logo-dot">.</span>${escapeHtml(cfg.suffix)}<span class="logo-bracket">/&gt;</span></a>`;
  }

  // --- META ---
  document.title = config.meta.pageTitle;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) metaDesc.setAttribute("content", config.meta.pageDescription);

  // --- LOGOS ---
  document.getElementById("nav-logo").innerHTML = logoHTML(config.logo);
  document.getElementById("mobile-logo").innerHTML = logoHTML(config.logo);
  document.getElementById("footer-logo").innerHTML = logoHTML(config.logo);

  // --- HERO ---
  const hero = config.hero;
  document.getElementById("hero-greeting").textContent = hero.greeting;
  document.getElementById("hero-name").innerHTML = `${hero.firstName} <span class="highlight">${hero.lastName}</span>`;
  document.getElementById("hero-role").textContent = hero.role;
  document.getElementById("hero-description").textContent = hero.description;
  document.getElementById("hero-description-sub").textContent = hero.descriptionSub;

  const heroPhoto = document.getElementById("hero-photo");
  heroPhoto.src = hero.photo;
  heroPhoto.alt = `${hero.firstName} ${hero.lastName}`;

  document.getElementById("hero-cta").innerHTML = `
    <a href="${hero.resumeLink}" class="btn btn-outline" target="_blank" rel="noopener noreferrer">Download Resume</a>
    <a href="${hero.githubLink}" class="btn btn-primary" target="_blank" rel="noopener noreferrer">Visit GitHub</a>
  `;

  // --- ABOUT ---
  const about = config.about;
  document.getElementById("about-subtitle").textContent = about.sectionSubtitle;
  document.getElementById("about-title").textContent = about.sectionTitle;

  const aboutPhoto = document.getElementById("about-photo");
  if (about.photo) {
    aboutPhoto.src = about.photo;
    aboutPhoto.alt = "About Me";
  }

  document.getElementById("about-cards").innerHTML = about.cards.map(card => `
    <div class="about-card">
      <i class="${card.icon} about-card-icon"></i>
      <h3>${card.title}</h3>
      <p>${card.line1}<br />${card.line2}</p>
    </div>
  `).join("");

  document.getElementById("about-text").innerHTML = about.paragraphs.map(p => `<p>${p}</p>`).join("");

  // --- SKILLS ---
  const skills = config.skills;
  document.getElementById("skills-subtitle").textContent = skills.sectionSubtitle;
  document.getElementById("skills-title").textContent = skills.sectionTitle;

  document.getElementById("skills-container").innerHTML = skills.categories.map(cat => `
    <div class="skills-category animate-on-scroll">
      <div class="category-header">
        <i class="${cat.icon}"></i>
        <h3>${cat.title}</h3>
      </div>
      <div class="skills-grid">
        ${cat.skills.map(s => `<div class="skill-tag"><i class="${s.icon}"></i> ${s.name}</div>`).join("")}
      </div>
    </div>
  `).join("");

  // --- EXPERIENCE ---
  const exp = config.experience;
  document.getElementById("experience-subtitle").textContent = exp.sectionSubtitle;
  document.getElementById("experience-title").textContent = exp.sectionTitle;

  document.getElementById("experience-timeline").innerHTML = exp.jobs.map(job => `
    <div class="timeline-item">
      <div class="timeline-dot"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <div>
            <h3>${job.title}</h3>
            <p class="timeline-company"><i class="fas fa-building"></i> ${job.company}</p>
          </div>
          <div class="timeline-meta">
            <span class="timeline-date"><i class="fas fa-calendar"></i> ${job.date}</span>
            <span class="timeline-location"><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
          </div>
        </div>
        <ul class="timeline-achievements">
          ${job.achievements.map(a => `
            <li>
              <span class="achievement-icon">${a.emoji}</span>
              ${a.text}
            </li>
          `).join("")}
        </ul>
      </div>
    </div>
  `).join("");

  // --- PROJECTS ---
  const projects = config.projects;
  document.getElementById("projects-subtitle").textContent = projects.sectionSubtitle;
  document.getElementById("projects-title").textContent = projects.sectionTitle;

  document.getElementById("projects-container").innerHTML = projects.categories.map(category => `
    <div class="project-category animate-on-scroll">
      <div class="category-header">
        <i class="${category.icon}"></i>
        <h3>${category.title}</h3>
      </div>
      <div class="projects-grid">
        ${category.projects.map(project => `
          <div class="project-card">
            ${project.image ? `<div class="project-image"><img src="${project.image}" alt="${project.title}" /></div>` : ''}
            <div class="project-content">
              <h4>${project.title}</h4>
              <p>${project.description}</p>
              <div class="project-tech">
                ${project.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}
              </div>
              ${project.link ? `<a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link"><i class="fas fa-external-link-alt"></i> View Project</a>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join("");

  // --- CERTIFICATIONS ---
  const certs = config.certifications;
  document.getElementById("certs-subtitle").textContent = certs.sectionSubtitle;
  document.getElementById("certs-title").textContent = certs.sectionTitle;

  document.getElementById("certs-grid").innerHTML = certs.certs.map(c => `
    <div class="cert-card">
      <div class="cert-icon"><i class="${c.icon}"></i></div>
      <h3>${c.title}</h3>
      <p class="cert-issuer">${c.issuer}</p>
      ${c.badge ? `<span class="cert-badge">${c.badge}</span>` : ""}
      ${c.tech ? `<span class="cert-tech">${c.tech}</span>` : ""}
    </div>
  `).join("");

  // --- CONTACT ---
  const contact = config.contact;
  document.getElementById("contact-subtitle").textContent = contact.sectionSubtitle;
  document.getElementById("contact-title").textContent = contact.sectionTitle;
  document.getElementById("contact-text").textContent = contact.text;

  document.getElementById("contact-cards").innerHTML = contact.channels.map(ch => `
    <a href="${ch.link}" ${ch.link.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener noreferrer"'} class="contact-card">
      <i class="${ch.icon}"></i>
      <h3>${ch.title}</h3>
      <p>${ch.value}</p>
    </a>
  `).join("");

  // --- FOOTER ---
  document.getElementById("footer-copyright").textContent = config.footer.copyright;

  // ============================
  // TYPING EFFECT (runs once on page load)
  // ============================
  const titles = hero.typingTitles || [hero.role];
  let charIndex = 0;
  const roleEl = document.getElementById("hero-role");
  const finalText = titles[0]; // Use first title only

  function typeEffect() {
    if (charIndex < finalText.length) {
      charIndex++;
      roleEl.textContent = finalText.substring(0, charIndex);
      setTimeout(typeEffect, 80);
    }
    // Animation stops when complete - no loop
  }

  setTimeout(typeEffect, 1000);

  // ============================
  // SCROLL ANIMATIONS
  // ============================
  const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, observerOptions);

  document.querySelectorAll(".animate-on-scroll").forEach(el => observer.observe(el));

  // ============================
  // STAGGERED SKILL TAG ANIMATION
  // ============================
  document.querySelectorAll(".skills-category").forEach(category => {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const tags = entry.target.querySelectorAll(".skill-tag");
          tags.forEach((tag, i) => {
            tag.style.opacity = "0";
            tag.style.transform = "translateY(10px) scale(0.95)";
            setTimeout(() => {
              tag.style.transition = "all 0.4s ease";
              tag.style.opacity = "1";
              tag.style.transform = "translateY(0) scale(1)";
            }, i * 50);
          });
          skillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    skillObserver.observe(category);
  });

  // ============================
  // SMOOTH SCROLL FOR NAV LINKS
  // ============================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // ============================
  // COUNTER ANIMATION
  // ============================
  function animateCounters() {
    document.querySelectorAll(".stat-number").forEach(counter => {
      const target = parseInt(counter.getAttribute("data-target"));
      const step = target / (2000 / 16);
      let current = 0;
      const update = () => {
        current += step;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      };
      update();
    });
  }

  const statsSection = document.querySelector(".hero-stats");
  if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounters(); statsObserver.unobserve(entry.target); }
      });
    }, { threshold: 0.5 });
    statsObserver.observe(statsSection);
  }
})();

// ============================
// NAVIGATION - Scroll Effect
// ============================
const desktopNav = document.getElementById("desktop-nav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    desktopNav.classList.add("scrolled");
  } else {
    desktopNav.classList.remove("scrolled");
  }
});

// ============================
// HAMBURGER MENU
// ============================
function toggleMenu() {
  const icon = document.querySelector(".hamburger-icon");
  const links = document.querySelector(".menu-links");
  icon.classList.toggle("open");
  links.classList.toggle("open");
}

// ============================
// ACTIVE NAV LINK HIGHLIGHT
// ============================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute("id");
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
  });
});

// ============================
// HAMBURGER MENU TOGGLE
// ============================
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}
