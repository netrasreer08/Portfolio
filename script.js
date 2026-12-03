// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const themeToggle = document.getElementById("themeToggle");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "☰";
  });
});

// Persistent dark/light theme
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") document.body.classList.add("light-theme");
if (themeToggle) {
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☾" : "☼";
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("portfolio-theme", isLight ? "light" : "dark");
  });
}

// Current year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Scroll progress, back-to-top, and active navigation
const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");
const sections = [...document.querySelectorAll("main section[id]")];
const sectionLinks = [...document.querySelectorAll(".nav-links a[href^='#']")];

function updateScrollUI() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  if (scrollProgress) scrollProgress.style.width = `${progress}%`;
  backToTop?.classList.toggle("visible", window.scrollY > 450);

  let current = "";
  for (const section of sections) {
    if (window.scrollY >= section.offsetTop - 150) current = section.id;
  }
  sectionLinks.forEach((link) => {
    const active = link.getAttribute("href") === `#${current}`;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
window.addEventListener("resize", updateScrollUI);
updateScrollUI();

backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Reveal sections/cards as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .about-text, .fact-card, .skill-card, .project-card, .timeline-item, .resume-panel, .contact-form"
);
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => element.classList.add("reveal"));
  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

// Project category filters and live search.
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const projectCards = [...document.querySelectorAll(".project-card[data-category]")];
const projectSearch = document.getElementById("projectSearch");
const filterCount = document.getElementById("filterCount");
let activeFilter = "all";

function filterProjects() {
  const query = (projectSearch?.value || "").trim().toLowerCase();
  let visibleCount = 0;
  projectCards.forEach((card) => {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const searchableText = `${card.dataset.search || ""} ${card.innerText}`.toLowerCase();
    const queryMatches = !query || searchableText.includes(query);
    const visible = categoryMatches && queryMatches;
    card.classList.toggle("is-hidden", !visible);
    if (visible) visibleCount += 1;
  });
  if (filterCount) {
    filterCount.textContent = visibleCount === 1 ? "Showing 1 project" : `Showing ${visibleCount} projects`;
  }
}
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter || "all";
    filterButtons.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    filterProjects();
  });
});
projectSearch?.addEventListener("input", filterProjects);

// Command palette: Ctrl/Cmd+K for quick navigation and actions.
const commandPalette=document.getElementById("commandPalette");
const commandTrigger=document.getElementById("commandTrigger");
const commandSearch=document.getElementById("commandSearch");
const commandItems=[...document.querySelectorAll("#commandList [data-command]")];
function openCommandPalette(){if(!commandPalette)return;commandPalette.classList.add("open");commandPalette.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");if(commandSearch){commandSearch.value="";commandItems.forEach(item=>item.hidden=false);commandSearch.focus();}}
function closeCommandPalette(){if(!commandPalette)return;commandPalette.classList.remove("open");commandPalette.setAttribute("aria-hidden","true");if(!document.querySelector(".modal-backdrop.open"))document.body.classList.remove("modal-open");commandTrigger?.focus();}
commandTrigger?.addEventListener("click",openCommandPalette);
document.addEventListener("keydown",event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==="k"){event.preventDefault();commandPalette?.classList.contains("open")?closeCommandPalette():openCommandPalette();}if(event.key==="Escape"){if(commandPalette?.classList.contains("open"))closeCommandPalette();document.querySelectorAll(".modal-backdrop.open:not(#commandPalette)").forEach(modal=>{modal.classList.remove("open");modal.setAttribute("aria-hidden","true");});if(!document.querySelector(".modal-backdrop.open"))document.body.classList.remove("modal-open");}});
commandSearch?.addEventListener("input",()=>{const q=commandSearch.value.toLowerCase().trim();commandItems.forEach(item=>item.hidden=!item.innerText.toLowerCase().includes(q));});
commandItems.forEach(item=>item.addEventListener("click",()=>{if(item.dataset.command==="navigate"){document.getElementById(item.dataset.target)?.scrollIntoView({behavior:"smooth"});closeCommandPalette();}else if(item.dataset.command==="theme"){document.getElementById("themeToggle")?.click();closeCommandPalette();}else if(item.dataset.command==="print"){closeCommandPalette();window.print();}}));
commandPalette?.addEventListener("click",event=>{if(event.target===commandPalette)closeCommandPalette();});

// Project details dialog.
const projectModal=document.getElementById("projectModal");
document.querySelectorAll(".project-detail-btn").forEach(button=>button.addEventListener("click",()=>{
 document.getElementById("projectModalTitle").textContent=button.dataset.projectTitle||"Project details";
 document.getElementById("projectModalDescription").textContent=button.dataset.projectDescription||"";
 const tech=document.getElementById("projectModalTech");tech.replaceChildren();
 (button.dataset.projectTech||"").split("·").map(s=>s.trim()).filter(Boolean).forEach(name=>{const span=document.createElement("span");span.textContent=name;tech.appendChild(span);});
 document.getElementById("projectModalLink").href=button.dataset.projectLink||"https://github.com/";
 projectModal.classList.add("open");projectModal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
}));
const certificateModal=document.getElementById("certificateModal");
document.querySelectorAll(".certificate-view").forEach(button=>button.addEventListener("click",()=>{
 document.getElementById("certificateModalTitle").textContent=button.dataset.certTitle||"Certificate details";
 document.getElementById("certificateModalIssuer").textContent=button.dataset.certIssuer||"";
 document.getElementById("certificateModalDescription").textContent=button.dataset.certDescription||"";
 const link=document.getElementById("certificateModalLink");const url=(button.dataset.certLink||"").trim();link.hidden=!/^https?:\/\//i.test(url);if(!link.hidden)link.href=url;
 certificateModal.classList.add("open");certificateModal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");
}));
document.querySelectorAll("[data-close-modal]").forEach(button=>button.addEventListener("click",()=>{const modal=button.closest(".modal-backdrop");modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(!document.querySelector(".modal-backdrop.open"))document.body.classList.remove("modal-open");}));
document.querySelectorAll(".modal-backdrop:not(#commandPalette)").forEach(modal=>modal.addEventListener("click",event=>{if(event.target===modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");if(!document.querySelector(".modal-backdrop.open"))document.body.classList.remove("modal-open");}}));

// Certificate filters.
document.querySelectorAll(".certificate-filter").forEach(button=>button.addEventListener("click",()=>{
 const category=button.dataset.certFilter||"all";
 document.querySelectorAll(".certificate-filter").forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
 document.querySelectorAll(".certificate-card").forEach(card=>card.classList.toggle("is-hidden",category!=="all"&&card.dataset.certCategory!==category));
}));

// Save favourite projects locally in this browser.
const savedProjectsKey="portfolio-saved-projects";let savedProjects=[];
try{savedProjects=JSON.parse(localStorage.getItem(savedProjectsKey)||"[]");}catch{savedProjects=[];}
function updateSaveButtons(){document.querySelectorAll("[data-save-project]").forEach(button=>{const saved=savedProjects.includes(button.dataset.saveProject);button.classList.toggle("saved",saved);button.setAttribute("aria-pressed",String(saved));button.textContent=saved?"★ Saved":"☆ Save";});}
updateSaveButtons();
document.querySelectorAll("[data-save-project]").forEach(button=>button.addEventListener("click",()=>{const id=button.dataset.saveProject;savedProjects=savedProjects.includes(id)?savedProjects.filter(item=>item!==id):[...savedProjects,id];localStorage.setItem(savedProjectsKey,JSON.stringify(savedProjects));updateSaveButtons();}));

// Copy email, share portfolio, and print-friendly view.
document.getElementById("copyEmail")?.addEventListener("click",async event=>{const button=event.currentTarget;try{await navigator.clipboard.writeText(button.dataset.email||"");button.textContent="Email copied ✓";}catch{window.location.href=`mailto:${button.dataset.email||""}`;button.textContent="Opening email app…";}});
document.getElementById("shareSite")?.addEventListener("click",async event=>{const button=event.currentTarget;const data={title:document.title,text:"Explore my personal portfolio",url:window.location.href};try{if(navigator.share)await navigator.share(data);else{await navigator.clipboard.writeText(window.location.href);button.textContent="Portfolio link copied ✓";}}catch(error){if(error?.name!=="AbortError")button.textContent="Copy the page URL from your browser";}});
document.getElementById("printPortfolio")?.addEventListener("click",()=>window.print());

// Contact form validation. This opens the visitor's email app; it is not a backend.
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();
  const recipient = "your.email@example.com"; // Replace with your real email.
  const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;

  if (recipient === "your.email@example.com") {
    if (formStatus) formStatus.textContent = "Demo mode: replace your.email@example.com in script.js before publishing. Your message has not been sent.";
    return;
  }
  if (formStatus) formStatus.textContent = "Opening your email app to send this message…";
  window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
