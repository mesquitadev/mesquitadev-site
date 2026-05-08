// === Year ===
document.getElementById('year').textContent = new Date().getFullYear();

// === i18n ===
let currentLang = localStorage.getItem('lang') || 'pt';
function applyLang(lang){
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  const dict = window.SITE_I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });
  // toggle pills
  document.querySelectorAll('.lang-pill').forEach(p => {
    p.classList.toggle('active', p.dataset.lang === lang);
  });
  // re-render localised lists
  renderStack();
  renderTimeline();
  renderProjects();
  renderWriting();
}
document.getElementById('langToggle').addEventListener('click', () => {
  applyLang(currentLang === 'pt' ? 'en' : 'pt');
});

// === Stack ===
function renderStack(){
  const grid = document.querySelector('.stack-grid');
  grid.innerHTML = '';
  window.SITE_STACK.forEach(g => {
    const div = document.createElement('div');
    div.className = 'stack-card reveal';
    div.innerHTML = `<h3>${currentLang==='pt'?g.titlePT:g.titleEN}</h3>
      <div class="stack-chips">${g.items.map(i=>`<span class="chip">${i}</span>`).join('')}</div>`;
    grid.appendChild(div);
  });
  observeReveal();
}

// === Timeline ===
function renderTimeline(){
  const tl = document.getElementById('timeline');
  tl.innerHTML = '';
  window.SITE_TIMELINE.forEach(it => {
    const div = document.createElement('div');
    div.className = 'tl-item reveal';
    div.innerHTML = `
      <div class="tl-period">${it.period}</div>
      <div class="tl-role">${currentLang==='pt'?it.rolePT:it.roleEN}</div>
      <div class="tl-company">${it.company}</div>
      <div class="tl-desc">${currentLang==='pt'?it.descPT:it.descEN}</div>
    `;
    tl.appendChild(div);
  });
  observeReveal();
}

// === Projects ===
function renderProjects(){
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  window.SITE_PROJECTS.forEach(p => {
    const div = document.createElement('div');
    div.className = 'project reveal';
    div.innerHTML = `
      <div class="project-head">
        <span class="project-tag">${p.tag}</span>
        <span class="project-icon">→</span>
      </div>
      <h3>${currentLang==='pt'?p.titlePT:p.titleEN}</h3>
      <p>${currentLang==='pt'?p.descPT:p.descEN}</p>
      <div class="project-stack">${p.stack.map(s=>`<span class="chip">${s}</span>`).join('')}</div>
    `;
    div.addEventListener('mousemove', e => {
      const r = div.getBoundingClientRect();
      div.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      div.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    grid.appendChild(div);
  });
  observeReveal();
}

// === Writing ===
function renderWriting(){
  const grid = document.getElementById('writingGrid');
  grid.innerHTML = '';
  window.SITE_WRITING.forEach(p => {
    const div = document.createElement('div');
    div.className = 'post reveal';
    div.innerHTML = `
      <div class="post-date">${p.date}</div>
      <h3>${currentLang==='pt'?p.titlePT:p.titleEN}</h3>
      <p>${currentLang==='pt'?p.descPT:p.descEN}</p>
      <span class="post-soon">${currentLang==='pt'?'em breve':'coming soon'}</span>
    `;
    grid.appendChild(div);
  });
  observeReveal();
}

// === Reveal on scroll ===
let _io;
function observeReveal(){
  if (_io) _io.disconnect();
  _io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting){ e.target.classList.add('in'); _io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -60px 0px', threshold: 0.05 });
  document.querySelectorAll('.reveal:not(.in)').forEach(el => _io.observe(el));
}

// === Terminal interactivity ===
const termInput = document.getElementById('termInput');
const termBody = document.getElementById('termBody');
function termWrite(html, asCmd=false){
  const div = document.createElement('div');
  div.className = 'line ' + (asCmd ? '' : 'tout');
  div.innerHTML = html;
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
}
function termCommand(raw){
  const cmd = raw.trim().toLowerCase();
  termWrite(`<span class="tprompt">~/mesquitadev</span> <span class="tdollar">$</span> <span class="tcmd">${escapeHtml(raw)}</span>`, true);
  if (!cmd) return;
  const t = (k) => window.SITE_I18N[currentLang][k];
  switch (cmd){
    case 'help':
      termWrite(`<span class="tcmd">about</span> · <span class="tcmd">stack</span> · <span class="tcmd">experience</span> · <span class="tcmd">projects</span> · <span class="tcmd">contact</span> · <span class="tcmd">whoami</span> · <span class="tcmd">cv</span> · <span class="tcmd">lang</span> · <span class="tcmd">clear</span>`);
      break;
    case 'whoami':
      termWrite('paulo victor mesquita · senior software engineer · tech lead'); break;
    case 'about': scrollToSec('#about'); termWrite(currentLang==='pt'?'navegando para → sobre':'scrolling to → about'); break;
    case 'stack': scrollToSec('#stack'); termWrite(currentLang==='pt'?'navegando para → stack':'scrolling to → stack'); break;
    case 'experience': case 'exp':
      scrollToSec('#experience'); termWrite(currentLang==='pt'?'navegando para → experiência':'scrolling to → experience'); break;
    case 'projects': scrollToSec('#projects'); termWrite(currentLang==='pt'?'navegando para → projetos':'scrolling to → projects'); break;
    case 'oss': case 'open': case 'opensource':
      scrollToSec('#oss'); termWrite('scrolling to → open source'); break;
    case 'contact': scrollToSec('#contact'); termWrite(currentLang==='pt'?'navegando para → contato':'scrolling to → contact'); break;
    case 'cv': case 'resume':
      termWrite(currentLang==='pt'?'baixando Curriculo - Paulo Mesquita.pdf …':'downloading Curriculo - Paulo Mesquita.pdf …');
      window.location.href = 'Curriculo - Paulo Mesquita.pdf'; break;
    case 'lang': case 'lang en': case 'lang pt':
      const next = currentLang === 'pt' ? 'en' : 'pt';
      applyLang(next);
      termWrite(`language → <em>${next.toUpperCase()}</em>`); break;
    case 'clear': case 'cls':
      termBody.innerHTML = ''; break;
    case 'sudo make me a coffee':
      termWrite('☕ <em>nope.</em>'); break;
    case 'ls':
      termWrite('about/  stack/  experience/  projects/  oss/  contact/  cv.pdf'); break;
    default:
      termWrite(`command not found: <em>${escapeHtml(cmd)}</em> — try <span class="tcmd">help</span>`);
  }
}
function escapeHtml(s){return s.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function scrollToSec(sel){
  const el = document.querySelector(sel);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
termInput.addEventListener('keydown', e => {
  if (e.key === 'Enter'){ termCommand(termInput.value); termInput.value=''; }
});
termInput.addEventListener('focus', () => termInput.parentElement.style.borderColor = 'var(--accent)');

// keep input focused when clicking anywhere in terminal
document.getElementById('terminal').addEventListener('click', e => {
  if (e.target.tagName !== 'INPUT') termInput.focus();
});

// === Contact form → mailto ===
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target);
  const subj = encodeURIComponent(`[contato site] ${fd.get('name')}`);
  const body = encodeURIComponent(`${fd.get('message')}\n\n— ${fd.get('name')} <${fd.get('email')}>`);
  window.location.href = `mailto:mesquitadev@gmail.com?subject=${subj}&body=${body}`;
});

// === Init ===
applyLang(currentLang);
observeReveal();
