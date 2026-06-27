/**
 * ═══════════════════════════════════════════════════════════
 *  PORTFOLIO HUYỀN BÍ  —  main.js
 *  Author : Nguyễn Văn Tuấn
 *  Version: 2.0
 *  Deps   : config.js (load trước file này)
 * ═══════════════════════════════════════════════════════════
 */

'use strict';

/* ── CONFIG từ config.js ──────────────────────────────── */
const _CFG          = window.PORTFOLIO_CONFIG || {};
const EDIT_PASSWORD = _CFG.editPassword || 'tuan2024';
const SK            = _CFG.storageKey   || 'portfolio_v4';

/* ── DEFAULT DATA ─────────────────────────────────────── */
const DEFAULT = {
  name      : 'Nguyễn Văn Tuấn',
  role      : 'Web Developer · Sinh viên CNTT',
  about     : 'Xin chào! Tôi là sinh viên ngành Công nghệ thông tin, đam mê xây dựng các ứng dụng web hiện đại. Tôi yêu thích việc biến những ý tưởng phức tạp thành sản phẩm đẹp và có ý nghĩa. Luôn học hỏi và khám phá những công nghệ mới mỗi ngày.',
  avatar    : '',
  ghUsername: '',
  stats: [
    { label: 'Trường học',       value: 'Trường Đại học của bạn' },
    { label: 'Chuyên ngành',     value: 'Công nghệ thông tin'     },
    { label: 'Kỹ năng nổi bật',  value: 'HTML · CSS · JS · React' },
  ],
  skills: [
    { group: 'Frontend',      color: '#61DAFB', items: ['HTML5','CSS3','JavaScript','TypeScript','React','Vue.js','Tailwind CSS'] },
    { group: 'Backend',       color: '#10B981', items: ['Node.js','NestJS','Express','Python'] },
    { group: 'Database',      color: '#F59E0B', items: ['MySQL','PostgreSQL','MongoDB','Prisma'] },
    { group: 'Tools & DevOps',color: '#8B5CF6', items: ['Git','GitHub','Docker','Vite','VS Code','Postman'] },
  ],
  edu: [
    { school: 'Trường Đại học của bạn', major: 'Ngành Công nghệ thông tin', year: '2022 – 2026', note: '' },
  ],
  socials: [
    { id: 'fb',    icon: 'facebook', label: 'Facebook',   url: '', cc: 'ci-fb'    },
    { id: 'gh',    icon: 'github',   label: 'GitHub',     url: '', cc: 'ci-gh'    },
    { id: 'mail',  icon: 'mail',     label: 'Email',      url: '', cc: 'ci-mail'  },
    { id: 'phone', icon: 'phone',    label: 'Điện thoại', url: '', cc: 'ci-phone' },
    { id: 'web',   icon: 'web',      label: 'Website',    url: '', cc: 'ci-web'   },
  ],
  projects: [],
};

/* Áp dụng config.js lên DEFAULT */
['name','role','about','avatar','ghUsername','stats','skills','edu','socials'].forEach(k => {
  if (_CFG[k] !== undefined) DEFAULT[k] = _CFG[k];
});

/* ── STATE ────────────────────────────────────────────── */
let D            = JSON.parse(JSON.stringify(DEFAULT));
let editMode     = false;
let origSnap     = null;
let editSocIdx   = null;
let editStatIdx  = null;
let editSkIdx    = null;
let editEduIdx   = null;
let allProjects  = [];
let activeFilter = 'Tất cả';

/* ═══════════════════════════════════════════════════════
   PERSIST
═══════════════════════════════════════════════════════ */
function loadData() {
  try {
    const saved = localStorage.getItem(SK);
    if (saved) D = { ...DEFAULT, ...JSON.parse(saved) };
  } catch (e) { /* ignore */ }
  render();
}

function persist() {
  try { localStorage.setItem(SK, JSON.stringify(D)); } catch (e) { /* ignore */ }
}

/* ═══════════════════════════════════════════════════════
   RENDER
═══════════════════════════════════════════════════════ */
function render() {
  document.getElementById('pageTitle').textContent  = `Portfolio – ${D.name}`;
  document.getElementById('heroName').textContent   = D.name;
  document.getElementById('heroRole').textContent   = D.role;
  document.getElementById('aboutText').textContent  = D.about;
  document.getElementById('footerName').textContent = D.name;
  document.getElementById('footerYear').textContent = new Date().getFullYear();

  if (D.ghUsername) document.getElementById('ghUsername').value = D.ghUsername;

  if (D.avatar) {
    document.getElementById('avatarImg').src              = D.avatar;
    document.getElementById('avatarImg').style.display    = 'block';
    document.getElementById('avatarEmojiWrap').style.display = 'none';
  }

  renderSocials();
  renderStats();
  renderSkills();
  renderEdu();
  renderContacts();

  if (D.projects && D.projects.length) {
    allProjects = D.projects;
    buildFilters();
    renderProjects(D.projects);
  }
}

/* ═══════════════════════════════════════════════════════
   SVG ICONS
═══════════════════════════════════════════════════════ */
const ICONS = {
  facebook : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
  github   : `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`,
  mail     : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  phone    : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 2.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 9.91a16 16 0 0 0 6.06 6.06l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  web      : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  star     : `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  fork     : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><circle cx="18" cy="6" r="3"/><path d="M18 9v1a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9"/><line x1="12" y1="12" x2="12" y2="15"/></svg>`,
  link     : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  edit     : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z"/></svg>`,
  plus     : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  calendar : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
};

/* ═══════════════════════════════════════════════════════
   SOCIALS (hero bar)
═══════════════════════════════════════════════════════ */
function renderSocials() {
  const wrap = document.getElementById('heroSocials');
  wrap.innerHTML = '';
  const list = editMode ? D.socials : D.socials.filter(s => s.url);
  list.forEach(s => {
    const btn = document.createElement('button');
    btn.className = 'social-btn';
    btn.innerHTML = `${ICONS[s.icon] || ICONS.web}<span>${h(s.label)}</span>`;
    const idx = D.socials.indexOf(s);
    if (editMode) {
      btn.title   = 'Click để chỉnh sửa';
      btn.onclick = () => openSocialEdit(idx);
    } else {
      btn.onclick = () => { if (s.url) window.open(s.url, '_blank'); };
    }
    wrap.appendChild(btn);
  });
}

function openSocialEdit(idx) {
  editSocIdx = idx;
  const s = D.socials[idx];
  document.getElementById('socialModalTitle').textContent = `✦ ${s.label}`;
  document.getElementById('sLabel').value = s.label;
  document.getElementById('sUrl').value   = s.url || '';
  openModal('socialModal');
  setTimeout(() => document.getElementById('sLabel').focus(), 80);
}

function saveSocial() {
  if (editSocIdx === null) return;
  D.socials[editSocIdx].label = document.getElementById('sLabel').value.trim() || D.socials[editSocIdx].label;
  D.socials[editSocIdx].url   = document.getElementById('sUrl').value.trim();
  renderSocials();
  renderContacts();
  closeModal('socialModal');
  toast('✓ Đã cập nhật liên kết!');
}

/* ═══════════════════════════════════════════════════════
   STATS (about)
═══════════════════════════════════════════════════════ */
const STAT_ICONS = [
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
];

function renderStats() {
  const wrap = document.getElementById('aboutStats');
  wrap.innerHTML = '';
  D.stats.forEach((st, i) => {
    const c = document.createElement('div');
    c.className = 'stat-card';
    c.innerHTML = `
      <div class="stat-icon">${STAT_ICONS[i % 3]}</div>
      <div>
        <div class="stat-label">${h(st.label)}</div>
        <div class="stat-value">${h(st.value)}</div>
      </div>`;
    if (editMode) { c.style.cursor = 'pointer'; c.title = 'Click để sửa'; c.onclick = () => openStatEdit(i); }
    wrap.appendChild(c);
  });
}

function openStatEdit(idx) {
  editStatIdx = idx;
  document.getElementById('stLabel').value = D.stats[idx].label;
  document.getElementById('stValue').value = D.stats[idx].value;
  openModal('statModal');
  setTimeout(() => document.getElementById('stLabel').focus(), 80);
}

function saveStat() {
  if (editStatIdx === null) return;
  D.stats[editStatIdx].label = document.getElementById('stLabel').value.trim() || D.stats[editStatIdx].label;
  D.stats[editStatIdx].value = document.getElementById('stValue').value.trim();
  renderStats();
  closeModal('statModal');
  toast('✓ Đã cập nhật!');
}

/* ═══════════════════════════════════════════════════════
   SKILLS
═══════════════════════════════════════════════════════ */
function renderSkills() {
  const wrap = document.getElementById('skillsWrap');
  wrap.innerHTML = '';

  D.skills.forEach((grp, gi) => {
    const div   = document.createElement('div');
    const chips = grp.items.map(sk =>
      `<span class="skill-chip"><span class="skill-dot" style="background:${grp.color}"></span>${h(sk)}</span>`
    ).join('');

    const editBtn = editMode
      ? `<button
           onclick="openSkillEdit(${gi})"
           style="background:rgba(245,158,11,.1);border:1px solid rgba(245,158,11,.3);
                  color:var(--g);border-radius:50px;padding:2px 10px;font-size:11px;
                  cursor:none;font-family:'Raleway',sans-serif;margin-left:auto;transition:.2s;"
           onmouseover="this.style.background='rgba(245,158,11,.2)'"
           onmouseout="this.style.background='rgba(245,158,11,.1)'"
         >${ICONS.edit} Sửa</button>`
      : '';

    div.innerHTML = `
      <div class="skill-group-title" style="color:${grp.color}">${h(grp.group)} ${editBtn}</div>
      <div class="skills-chips">${chips}</div>`;
    wrap.appendChild(div);
  });

  if (editMode) {
    const addBtn = document.createElement('button');
    addBtn.style.cssText =
      'display:flex;align-items:center;gap:6px;background:transparent;border:1px dashed rgba(139,92,246,.3);' +
      'color:var(--t3);border-radius:var(--r);padding:10px 18px;font-family:"Raleway",sans-serif;' +
      'font-size:13px;cursor:none;transition:.2s;margin-top:.5rem;';
    addBtn.innerHTML = `${ICONS.plus} Thêm nhóm kỹ năng`;
    addBtn.onmouseover = () => { addBtn.style.borderColor = 'var(--v)';   addBtn.style.color = 'var(--v2)'; };
    addBtn.onmouseout  = () => { addBtn.style.borderColor = 'rgba(139,92,246,.3)'; addBtn.style.color = 'var(--t3)'; };
    addBtn.onclick = () => openSkillEdit(-1);
    wrap.appendChild(addBtn);
  }
}

function openSkillEdit(idx) {
  editSkIdx = idx;
  if (idx === -1) {
    document.getElementById('skGroup').value = '';
    document.getElementById('skColor').value = '#8B5CF6';
    document.getElementById('skItems').value = '';
  } else {
    const g = D.skills[idx];
    document.getElementById('skGroup').value = g.group;
    document.getElementById('skColor').value = g.color;
    document.getElementById('skItems').value = g.items.join(', ');
  }
  openModal('skillModal');
  setTimeout(() => document.getElementById('skGroup').focus(), 80);
}

function saveSkillGroup() {
  const group = document.getElementById('skGroup').value.trim();
  const color = document.getElementById('skColor').value.trim() || '#8B5CF6';
  const items = document.getElementById('skItems').value.split(',').map(s => s.trim()).filter(Boolean);
  if (!group || !items.length) return;
  if (editSkIdx === -1) D.skills.push({ group, color, items });
  else D.skills[editSkIdx] = { group, color, items };
  renderSkills();
  closeModal('skillModal');
  toast('✓ Kỹ năng đã cập nhật!');
}

/* ═══════════════════════════════════════════════════════
   EDUCATION
═══════════════════════════════════════════════════════ */
function renderEdu() {
  const wrap = document.getElementById('eduTimeline');
  wrap.innerHTML = '';

  D.edu.forEach((e, i) => {
    const item     = document.createElement('div');
    item.className = 'edu-item';
    const noteHtml = e.note
      ? `<div style="font-size:13px;color:var(--v2);margin-top:.5rem;font-style:italic">${h(e.note)}</div>`
      : '';
    item.innerHTML = `
      <div class="edu-dot"></div>
      <div class="edu-card"
           ${editMode ? `onclick="openEduEdit(${i})" style="cursor:pointer" title="Click để sửa"` : ''}>
        <div class="edu-badge">
          ${ICONS.calendar.replace('stroke-width="2"','stroke-width="2" style="width:11px;height:11px"')}
          ${h(e.year)}
        </div>
        <div class="edu-school">${h(e.school)}</div>
        <div class="edu-major">${h(e.major)}</div>
        ${noteHtml}
      </div>`;
    wrap.appendChild(item);
  });

  if (editMode) {
    const addWrap = document.createElement('div');
    addWrap.className = 'edu-item';
    addWrap.innerHTML = `
      <div class="edu-dot" style="border-color:rgba(245,158,11,.4)"></div>
      <button onclick="openEduEdit(-1)"
        style="width:100%;background:transparent;border:1px dashed rgba(245,158,11,.3);
               border-radius:var(--r);color:var(--t3);padding:12px;
               font-family:'Raleway',sans-serif;font-size:13px;cursor:none;transition:.2s;
               display:flex;align-items:center;gap:6px;justify-content:center;"
        onmouseover="this.style.borderColor='var(--g)';this.style.color='var(--g2)'"
        onmouseout="this.style.borderColor='rgba(245,158,11,.3)';this.style.color='var(--t3)'">
        ${ICONS.plus} Thêm trường học / chứng chỉ
      </button>`;
    wrap.appendChild(addWrap);
  }
}

function openEduEdit(idx) {
  editEduIdx = idx;
  const fields = ['eduSchoolInp','eduMajorInp','eduYearInp','eduNoteInp'];
  if (idx === -1) {
    fields.forEach(id => document.getElementById(id).value = '');
  } else {
    const e = D.edu[idx];
    document.getElementById('eduSchoolInp').value = e.school;
    document.getElementById('eduMajorInp').value  = e.major;
    document.getElementById('eduYearInp').value   = e.year;
    document.getElementById('eduNoteInp').value   = e.note || '';
  }
  openModal('eduModal');
  setTimeout(() => document.getElementById('eduSchoolInp').focus(), 80);
}

function saveEdu() {
  const school = document.getElementById('eduSchoolInp').value.trim();
  if (!school) return;
  const entry = {
    school,
    major : document.getElementById('eduMajorInp').value.trim(),
    year  : document.getElementById('eduYearInp').value.trim(),
    note  : document.getElementById('eduNoteInp').value.trim(),
  };
  if (editEduIdx === -1) D.edu.push(entry);
  else D.edu[editEduIdx] = entry;
  renderEdu();
  closeModal('eduModal');
  toast('✓ Đã cập nhật học vấn!');
}

/* ═══════════════════════════════════════════════════════
   CONTACTS
═══════════════════════════════════════════════════════ */
function renderContacts() {
  const grid = document.getElementById('contactGrid');
  grid.innerHTML = '';
  const list = editMode ? D.socials : D.socials.filter(s => s.url);
  list.forEach(s => {
    const card    = document.createElement('div');
    card.className = 'contact-card';
    const display  = s.url ? s.url.replace('mailto:', '').replace('tel:', '') : (editMode ? 'Chưa thiết lập' : '');
    card.innerHTML = `
      <div class="contact-icon ${s.cc}">${ICONS[s.icon] || ICONS.web}</div>
      <div>
        <div class="cc-label">${h(s.label)}</div>
        <div class="cc-value" title="${h(s.url || '')}">${h(display)}</div>
      </div>`;
    const idx = D.socials.indexOf(s);
    if (editMode) {
      card.onclick = () => openSocialEdit(idx);
    } else if (s.url) {
      card.onclick = () => window.open(s.url, '_blank');
      card.style.cursor = 'pointer';
    }
    grid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════
   GITHUB API
═══════════════════════════════════════════════════════ */
const LANG_COLORS = {
  JavaScript:'#F1E05A', TypeScript:'#3178C6', Python:'#3572A5',
  HTML:'#E34C26',       CSS:'#563D7C',        Vue:'#41B883',
  React:'#61DAFB',      Java:'#B07219',       PHP:'#4F5D95',
  Go:'#00ADD8',         Rust:'#DEA584',       'C#':'#178600',
  'C++':'#F34B7D',      Shell:'#89E051',      Kotlin:'#A97BFF',
};

async function fetchGitHub() {
  const uname = document.getElementById('ghUsername').value.trim();
  if (!uname) { toast('Nhập GitHub username!', false); return; }

  D.ghUsername = uname;
  const btn    = document.getElementById('btnFetch');
  btn.classList.add('loading');
  btn.disabled = true;
  showSkeletons();

  try {
    const [reposRes, userRes] = await Promise.all([
      fetch(`https://api.github.com/users/${uname}/repos?sort=updated&per_page=100`),
      fetch(`https://api.github.com/users/${uname}`),
    ]);
    if (!reposRes.ok) throw new Error('user not found');

    const repos = await reposRes.json();
    const user  = userRes.ok ? await userRes.json() : null;

    /* update GitHub social URL */
    const ghIdx = D.socials.findIndex(s => s.id === 'gh');
    if (ghIdx >= 0 && user) D.socials[ghIdx].url = user.html_url;

    allProjects = repos
      .filter(r => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.updated_at) - new Date(a.updated_at))
      .map(r => ({
        name    : r.name,
        desc    : r.description || 'Không có mô tả.',
        url     : r.html_url,
        homepage: r.homepage || '',
        stars   : r.stargazers_count,
        forks   : r.forks_count,
        lang    : r.language || '',
        topics  : r.topics   || [],
        updated : r.updated_at,
      }));

    D.projects = allProjects;
    buildFilters();
    renderProjects(allProjects);
    renderSocials();
    renderContacts();
    toast(`✓ Đã tải ${allProjects.length} repos từ @${uname}!`);
  } catch (e) {
    document.getElementById('projectsGrid').innerHTML =
      `<div class="proj-empty">
         <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
         Không tìm thấy "@${h(uname)}" trên GitHub.
       </div>`;
    toast('Không tìm thấy user GitHub', false);
  } finally {
    btn.classList.remove('loading');
    btn.disabled = false;
  }
}

function buildFilters() {
  const langs = [...new Set(allProjects.map(p => p.lang).filter(Boolean))].slice(0, 8);
  const wrap  = document.getElementById('projFilters');
  wrap.innerHTML = '';
  wrap.style.display = 'flex';
  ['Tất cả', ...langs].forEach(l => {
    const b = document.createElement('button');
    b.className = 'proj-filter' + (l === activeFilter ? ' active' : '');
    b.textContent = l;
    b.onclick = () => {
      activeFilter = l;
      buildFilters();
      renderProjects(l === 'Tất cả' ? allProjects : allProjects.filter(p => p.lang === l));
    };
    wrap.appendChild(b);
  });
}

function showSkeletons() {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const c = document.createElement('div');
    c.className = 'proj-card';
    c.innerHTML = `
      <div style="display:flex;gap:10px;align-items:center">
        <div style="width:36px;height:36px;border-radius:9px;background:var(--bg3);animation:fadeUp .9s infinite alternate"></div>
        <div style="flex:1;height:15px;border-radius:6px;background:var(--bg3);animation:fadeUp .9s infinite alternate .1s"></div>
      </div>
      <div style="height:12px;border-radius:6px;width:90%;background:var(--bg3);animation:fadeUp .9s infinite alternate .2s"></div>
      <div style="height:12px;border-radius:6px;width:70%;background:var(--bg3);animation:fadeUp .9s infinite alternate .3s"></div>
      <div style="height:10px;border-radius:6px;width:35%;background:var(--bg3);animation:fadeUp .9s infinite alternate .4s"></div>`;
    grid.appendChild(c);
  }
}

function renderProjects(list) {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  if (!list.length) {
    grid.innerHTML = `<div class="proj-empty">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      Không có repo nào phù hợp.
    </div>`;
    return;
  }
  list.forEach((p, i) => {
    const card   = document.createElement('div');
    card.className = 'proj-card';
    card.style.animationDelay = (i * 50) + 'ms';

    const lc       = LANG_COLORS[p.lang] || '#7C6FA0';
    const langBadge = p.lang
      ? `<span class="proj-lang" style="color:${lc};border-color:${lc}40">${h(p.lang)}</span>`
      : '';
    const demoBtn = p.homepage
      ? `<a class="proj-link demo" href="${h(p.homepage)}" target="_blank" rel="noopener">Demo ${ICONS.link}</a>`
      : '';
    const topicsHtml = p.topics && p.topics.length
      ? `<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
           ${p.topics.slice(0, 4).map(t => `<span style="font-size:10px;padding:2px 8px;border-radius:20px;border:1px solid rgba(139,92,246,.2);color:var(--t3)">${h(t)}</span>`).join('')}
         </div>`
      : '';

    card.innerHTML = `
      <div class="proj-card-header">
        <div class="proj-icon">📦</div>
        <div style="flex:1"><div class="proj-name">${h(p.name)}</div></div>
        ${langBadge}
      </div>
      <div class="proj-desc">${h(p.desc)}</div>
      ${topicsHtml}
      <div class="proj-meta">
        <span class="proj-stat">${ICONS.star} ${p.stars}</span>
        <span class="proj-stat">${ICONS.fork} ${p.forks}</span>
        <div class="proj-actions">
          <a class="proj-link" href="${h(p.url)}" target="_blank" rel="noopener">GitHub ${ICONS.link}</a>
          ${demoBtn}
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

/* ═══════════════════════════════════════════════════════
   AVATAR
═══════════════════════════════════════════════════════ */
function handleAvatarClick() {
  if (!editMode) return;
  document.getElementById('avatarInput').click();
}

function handleAvatarFile(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    D.avatar = ev.target.result;
    document.getElementById('avatarImg').src              = D.avatar;
    document.getElementById('avatarImg').style.display    = 'block';
    document.getElementById('avatarEmojiWrap').style.display = 'none';
    toast('✓ Đã cập nhật ảnh!');
  };
  reader.readAsDataURL(file);
}

/* ═══════════════════════════════════════════════════════
   EDIT MODE
═══════════════════════════════════════════════════════ */
function requestEdit() {
  document.getElementById('pwInput').value = '';
  document.getElementById('pwError').style.display = 'none';
  openModal('pwModal');
  setTimeout(() => document.getElementById('pwInput').focus(), 80);
}

function verifyPw() {
  if (document.getElementById('pwInput').value === EDIT_PASSWORD) {
    closeModal('pwModal');
    enterEdit();
  } else {
    const err = document.getElementById('pwError');
    err.style.display   = 'block';
    err.style.animation = 'none';
    requestAnimationFrame(() => { err.style.animation = 'shake .3s'; });
    document.getElementById('pwInput').value = '';
    document.getElementById('pwInput').focus();
  }
}

function enterEdit() {
  origSnap = JSON.stringify(D);
  editMode = true;
  document.body.classList.add('edit-mode');
  ['heroName', 'heroRole', 'aboutText'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.contentEditable = 'true';
  });
  document.getElementById('btnEditNav').style.display = 'none';
  renderSocials();
  renderStats();
  renderSkills();
  renderEdu();
  renderContacts();
  toast('✦ Chế độ chỉnh sửa  •  Ctrl+S lưu  •  ESC hủy', false);
}

function exitEdit() {
  editMode = false;
  document.body.classList.remove('edit-mode');
  ['heroName', 'heroRole', 'aboutText'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.contentEditable = 'false';
  });
  document.getElementById('btnEditNav').style.display = '';
  renderSocials();
  renderStats();
  renderSkills();
  renderEdu();
  renderContacts();
}

function saveAll() {
  D.name       = document.getElementById('heroName').textContent.trim();
  D.role       = document.getElementById('heroRole').textContent.trim();
  D.about      = document.getElementById('aboutText').textContent.trim();
  D.ghUsername = document.getElementById('ghUsername').value.trim();
  persist();
  document.getElementById('pageTitle').textContent  = `Portfolio – ${D.name}`;
  document.getElementById('footerName').textContent = D.name;
  exitEdit();
  toast('✓ Đã lưu tất cả thay đổi!');
}

function cancelEdit() {
  if (origSnap) D = JSON.parse(origSnap);
  exitEdit();
  render();
  toast('Đã hủy – khôi phục dữ liệu gốc');
}

/* ═══════════════════════════════════════════════════════
   MODAL HELPERS
═══════════════════════════════════════════════════════ */
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.classList.remove('open'); });
});

/* ═══════════════════════════════════════════════════════
   TOAST
═══════════════════════════════════════════════════════ */
let toastTimer;
function toast(msg, ok = true) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.className   = 'toast show' + (ok ? '' : ' err');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ═══════════════════════════════════════════════════════
   ESCAPE HTML
═══════════════════════════════════════════════════════ */
function h(s) {
  if (!s) return '';
  return String(s)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;');
}

/* ═══════════════════════════════════════════════════════
   CUSTOM CURSOR
═══════════════════════════════════════════════════════ */
(function initCursor() {
  const dot  = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let tx = 0, ty = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    tx = e.clientX; ty = e.clientY;
    dot.style.left = tx + 'px';
    dot.style.top  = ty + 'px';
  });

  (function smooth() {
    rx += (tx - rx) * 0.13;
    ry += (ty - ry) * 0.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(smooth);
  })();

  document.addEventListener('mousedown', () => document.body.classList.add('cursor-click'));
  document.addEventListener('mouseup',   () => document.body.classList.remove('cursor-click'));

  function addHover(el) {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  }
  document.querySelectorAll('a, button, [contenteditable]').forEach(addHover);

  /* observe future elements */
  new MutationObserver(muts => {
    muts.forEach(m => m.addedNodes.forEach(n => {
      if (n.nodeType !== 1) return;
      if (['A','BUTTON'].includes(n.tagName)) addHover(n);
      n.querySelectorAll && n.querySelectorAll('a, button').forEach(addHover);
    }));
  }).observe(document.body, { childList: true, subtree: true });
})();

/* ═══════════════════════════════════════════════════════
   CANVAS PARTICLES
═══════════════════════════════════════════════════════ */
(function initCanvas() {
  const cv  = document.getElementById('canvas-bg');
  const ctx = cv.getContext('2d');
  let W, H, P = [], mx = -999, my = -999;

  function resize() { W = cv.width = innerWidth; H = cv.height = innerHeight; }

  function mkParticle() {
    return {
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.3,
      vx: (Math.random() - .5) * .18,
      vy: (Math.random() - .5) * .18,
      o: Math.random(),
      do: (Math.random() - .5) * .007,
      hue: Math.random() > .65 ? 40 : 270,
    };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    P.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.o += p.do;
      if (p.o > 1 || p.o < 0) p.do *= -1;
      if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
      if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
      const dx = p.x - mx, dy = p.y - my, d = Math.sqrt(dx*dx + dy*dy);
      if (d < 100) { p.x += dx / d * 2; p.y += dy / d * 2; }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${p.hue},70%,78%,${p.o * .75})`;
      ctx.fill();
    });

    /* connection lines */
    for (let i = 0; i < P.length; i++) {
      for (let j = i + 1; j < P.length; j++) {
        const a = P[i], b = P[j];
        const dx = a.x - b.x, dy = a.y - b.y, d = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(139,92,246,${(1 - d / 100) * .07})`;
          ctx.lineWidth   = .6;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  resize();
  P = Array.from({ length: 180 }, mkParticle);
  draw();

  window.addEventListener('resize',    () => { resize(); P = Array.from({ length: 180 }, mkParticle); });
  window.addEventListener('mousemove', e  => { mx = e.clientX; my = e.clientY; });
  window.addEventListener('mouseleave',() => { mx = -999; my = -999; });
})();

/* ═══════════════════════════════════════════════════════
   SCROLL REVEAL + NAV PROGRESS
═══════════════════════════════════════════════════════ */
const revealObserver = new IntersectionObserver(
  entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
  { threshold: .12 }
);
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

window.addEventListener('scroll', () => {
  const pct = (scrollY / (document.body.scrollHeight - innerHeight)) * 100;
  document.getElementById('navProgress').style.width = pct + '%';
}, { passive: true });

/* ═══════════════════════════════════════════════════════
   KEYBOARD SHORTCUTS
═══════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  const ctrl = e.ctrlKey || e.metaKey;
  if (ctrl && e.key === 'e' && !editMode) { e.preventDefault(); requestEdit(); }
  if (ctrl && e.key === 's' &&  editMode) { e.preventDefault(); saveAll(); }
  if (e.key === 'Escape' &&     editMode) { cancelEdit(); }
});

/* ═══════════════════════════════════════════════════════
   BOOT
═══════════════════════════════════════════════════════ */
loadData();
