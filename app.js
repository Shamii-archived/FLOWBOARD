/* FLOWBOARD · local-first workspace. No build step or external services. */
(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[ch]);
  const iconPaths = {
    layout: '<rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="5" rx="1.5"/><rect x="13" y="10" width="8" height="11" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/>',
    check: '<path d="m9 12 2 2 4-4"/><rect x="3" y="3" width="18" height="18" rx="4"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    settings: '<path d="m9 3-.6 2.1-2 .9-2-.6-2 3.4 1.6 1.5v2.4L2.4 14l2 3.4 2-.6 2 .9L9 20h4l.6-2.3 2-.9 2 .6 2-3.4-1.6-1.3v-2.4L19.6 9l-2-3.4-2 .6-2-.9L13 3z"/><circle cx="11" cy="11.5" r="3"/>',
    search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 20h4"/>',
    chevronDown: '<path d="m6 9 6 6 6-6"/>',
    chevronRight: '<path d="m9 18 6-6-6-6"/>',
    chevronLeft: '<path d="m15 18-6-6 6-6"/>',
    panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="m6 6 12 12M18 6 6 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 12l9 5 9-5M3 16l9 5 9-5"/>',
    circleCheck: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M3 6h1M3 12h1M3 18h1"/>',
    alert: '<path d="M12 3 2 20h20L12 3zM12 9v4M12 16h.01"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z"/>',
    box: '<path d="m12 3 9 5-9 5-9-5 9-5zM3 8v9l9 5 9-5V8M12 13v9"/>',
    pen: '<path d="m14 5 5 5M4 20l5-1L21 7l-4-4L5 15l-1 5z"/>',
    chart: '<path d="M4 20V4M4 20h17M8 16v-4M13 16V8M18 16V5"/>',
    trash: '<path d="M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    user: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
    database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 4 16 4 16 0V5M4 12c0 4 16 4 16 0"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
    refresh: '<path d="M20 7v5h-5M4 17v-5h5M5 9a7 7 0 0 1 12-3l3 6M4 12l3 6a7 7 0 0 0 12-3"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    columns: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M15 4v16"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${iconPaths[name] || ''}</svg>`;
  const colors = ['#6654d9', '#287fa3', '#b46b37', '#38866b', '#b34e80', '#596caa'];
  const statuses = ['Backlog', 'To Do', 'In Progress', 'Review', 'Completed'];
  const columnColors = ['#9aa2b3', '#6585d5', '#8065db', '#d39a42', '#3c9b78'];
  const navItems = [
    ['overview', 'Overview', 'layout'], ['tasks', 'My Tasks', 'check'],
    ['projects', 'Projects', 'folder'], ['calendar', 'Calendar', 'calendar'],
    ['team', 'Team', 'users'], ['settings', 'Settings', 'settings']
  ];
  const uid = () => globalThis.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const dateKey = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const offsetDate = n => { const d = new Date(); d.setDate(d.getDate() + n); return dateKey(d); };
  const parseDate = value => new Date(`${value}T12:00:00`);
  const formatDate = (value, options = { month: 'short', day: 'numeric' }) => {
    if (!value) return 'No due date';
    const d = parseDate(value);
    return Number.isNaN(d.getTime()) ? 'Invalid date' : d.toLocaleDateString(undefined, options);
  };
  const safeColor = value => colors.includes(value) ? value : colors[0];
  const seed = () => {
    const members = [
      { id: 'm1', name: 'Alex Morgan', role: 'Workspace admin', color: colors[0] },
      { id: 'm2', name: 'Jordan Lee', role: 'Product designer', color: colors[1] },
      { id: 'm3', name: 'Sam Rivera', role: 'Frontend engineer', color: colors[3] },
      { id: 'm4', name: 'Taylor Kim', role: 'Marketing lead', color: colors[4] }
    ];
    const projects = [
      { id: 'p1', name: 'Website Redesign', description: 'Refresh the marketing website with a clearer information architecture and a new visual system.', color: colors[0], icon: 'globe', due: offsetDate(12), status: 'Active', members: ['m1','m2','m3'] },
      { id: 'p2', name: 'Mobile App Launch', description: 'Prepare the mobile experience for its public release.', color: colors[1], icon: 'box', due: offsetDate(18), status: 'Active', members: ['m1','m3'] },
      { id: 'p3', name: 'Brand Guidelines', description: 'Create a shared visual and editorial guide for the team.', color: colors[2], icon: 'pen', due: offsetDate(6), status: 'Active', members: ['m2','m4'] },
      { id: 'p4', name: 'Analytics Dashboard', description: 'Build a reporting workspace for product and growth metrics.', color: colors[3], icon: 'chart', due: offsetDate(24), status: 'Active', members: ['m1','m3','m4'] }
    ];
    const rows = [
      ['Homepage wireframes','p1','Completed','Medium',-8,'m2'],
      ['Navigation structure','p1','Completed','Low',-6,'m1'],
      ['Design system tokens','p1','Completed','Medium',-4,'m2'],
      ['Build landing page','p1','In Progress','High',2,'m3'],
      ['Accessibility review','p1','Review','High',4,'m1'],
      ['SEO metadata audit','p1','To Do','Medium',8,'m4'],
      ['Release checklist','p2','Completed','Medium',-5,'m1'],
      ['Onboarding flow','p2','Completed','High',-2,'m2'],
      ['Push notification setup','p2','In Progress','High',3,'m3'],
      ['App store screenshots','p2','To Do','Medium',7,'m4'],
      ['Beta feedback synthesis','p2','Backlog','Low',13,'m1'],
      ['Logo usage rules','p3','Completed','Medium',-3,'m2'],
      ['Typography guidelines','p3','Completed','Medium',-1,'m2'],
      ['Voice and tone guide','p3','In Progress','High',-1,'m4'],
      ['Brand asset library','p3','Review','Medium',5,'m1'],
      ['Define KPI definitions','p4','Completed','High',-2,'m1'],
      ['Data source mapping','p4','Completed','Medium',1,'m3'],
      ['Build chart components','p4','In Progress','Medium',9,'m3'],
      ['Reporting filters','p4','To Do','Medium',14,'m1'],
      ['Export requirements','p4','Backlog','Low',20,'m4']
    ];
    const tasks = rows.map(([title, projectId, status, priority, due, assignee], i) => ({
      id: `t${i + 1}`, title, projectId, status, priority, due: offsetDate(due), assignee,
      description: '', tags: [], updated: Date.now() - (i + 1) * 3600000
    }));
    return { id: 'w1', name: 'Studio Workspace', members, projects, tasks, activity: [
      { text: 'Jordan Lee completed Design system tokens', time: Date.now() - 45 * 60000, kind: 'check' },
      { text: 'Alex Morgan moved Accessibility review to Review', time: Date.now() - 3 * 3600000, kind: 'columns' },
      { text: 'Taylor Kim updated Voice and tone guide', time: Date.now() - 6 * 3600000, kind: 'pen' }
    ], read: [] };
  };
  const storageKey = 'flowboard.workspace.v1';
  let storageProblem = false;
  const freshState = () => ({ version: 1, current: 'w1', workspaces: [seed()], prefs: { theme: 'light', compact: false } });
  function loadState() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return freshState();
      const parsed = JSON.parse(raw);
      if (parsed.version !== 1 || !Array.isArray(parsed.workspaces) || !parsed.workspaces.length ||
          !parsed.workspaces.every(w => w && Array.isArray(w.projects) && Array.isArray(w.tasks) && Array.isArray(w.members) && Array.isArray(w.activity) && Array.isArray(w.read))) {
        throw new Error('Unsupported workspace data');
      }
      parsed.prefs = { theme: ['light', 'dark'].includes(parsed.prefs?.theme) ? parsed.prefs.theme : 'light', compact: !!parsed.prefs?.compact };
      if (!parsed.workspaces.some(w => w.id === parsed.current)) parsed.current = parsed.workspaces[0].id;
      return parsed;
    } catch (error) {
      console.warn('FLOWBOARD could not load saved data.', error);
      storageProblem = true;
      return freshState();
    }
  }
  let state = loadState();
  const workspace = () => state.workspaces.find(w => w.id === state.current);
  const project = id => workspace().projects.find(p => p.id === id);
  const task = id => workspace().tasks.find(t => t.id === id);
  const member = id => workspace().members.find(m => m.id === id);
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); storageProblem = false; return true; }
    catch (error) { console.warn('FLOWBOARD could not save data.', error); storageProblem = true; toast('Unable to save locally. Check browser storage settings.'); return false; }
  }
  function log(text, kind = 'activity') {
    workspace().activity.unshift({ text, kind, time: Date.now() });
    workspace().activity = workspace().activity.slice(0, 100);
  }
  function toast(message) {
    const el = document.createElement('div');
    el.className = 'toast'; el.textContent = message; $('#toasts').append(el);
    setTimeout(() => el.remove(), 3500);
  }
  function timeAgo(time) {
    const minutes = Math.max(0, Math.floor((Date.now() - Number(time)) / 60000));
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    if (minutes < 1440) return `${Math.floor(minutes / 60)} hr ago`;
    return `${Math.floor(minutes / 1440)} days ago`;
  }
  const initials = name => String(name || '?').trim().split(/\s+/).slice(0, 2).map(s => s[0] || '').join('').toUpperCase();
  const avatar = m => `<span class="avatar" title="${escapeHTML(m?.name || 'Unassigned')}" style="color:${safeColor(m?.color)}">${escapeHTML(initials(m?.name))}</span>`;
  const projectMark = p => `<span class="project-mark" style="--project-color:${safeColor(p.color)}">${icon(['globe','box','pen','chart','folder','layers'].includes(p.icon) ? p.icon : 'folder')}</span>`;
  const progress = p => {
    const tasks = workspace().tasks.filter(t => t.projectId === p.id);
    return tasks.length ? Math.round(tasks.filter(t => t.status === 'Completed').length / tasks.length * 100) : 0;
  };
  const progressBar = p => `<div class="progress-wrap" style="--project-color:${safeColor(p.color)}"><div class="progress-label"><span>Progress</span><strong>${progress(p)}%</strong></div><div class="progress-track" role="progressbar" aria-label="Project progress" aria-valuenow="${progress(p)}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${progress(p)}%"></div></div></div>`;
  const btn = (label, action, name, extra = '', primary = false) => `<button type="button" class="btn ${primary ? 'primary' : ''}" data-action="${action}" ${extra}>${name ? icon(name) : ''}${label}</button>`;
  const empty = (title, detail, name = 'layers') => `<div class="empty">${icon(name)}<strong>${escapeHTML(title)}</strong><span>${escapeHTML(detail)}</span></div>`;
  const pageHead = (title, subtitle, action = '') => `<div class="page-head"><div><h1>${escapeHTML(title)}</h1><p>${escapeHTML(subtitle)}</p></div>${action}</div>`;
  const pill = value => `<span class="pill ${['High','Medium','Low'].includes(value) ? value.toLowerCase() : 'accent'}">${escapeHTML(value)}</span>`;
  let route = { page: 'overview', id: '' };
  let filters = { query: '', project: 'all', priority: 'all', assignee: 'all' };
  let projectQuery = '';
  let mobileColumn = 'To Do';
  let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let pendingConfirm = null;
  let dragId = null;
  let currentPopover = null;
  let dialogReturnFocus = null;
  function readRoute() {
    const [page, id] = location.hash.replace(/^#\/?/, '').split('/');
    route = { page: [...navItems.map(n => n[0]), 'project'].includes(page) ? page : 'overview', id: id || '' };
    if (route.page === 'project' && !project(route.id)) route = { page: 'projects', id: '' };
  }
  function navigate(page, id = '') {
    closePopover(); closeDrawer();
    const hash = `#/${page}${id ? '/' + encodeURIComponent(id) : ''}`;
    if (location.hash === hash) { readRoute(); render(); } else location.hash = hash;
  }
  function closeDrawer() { $('#app').classList.remove('drawer-open'); $('#scrim').hidden = true; }
  function renderShell() {
    const w = workspace();
    const activePage = route.page === 'project' ? 'projects' : route.page;
    const mark = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16l-3 4H4zM4 10h12l-3 4H4zM4 15h8l-3 4H4z" fill="currentColor"/></svg>';
    $('#sidebar').innerHTML = `<div class="brand-row"><div class="brand"><span class="brand-mark">${mark}</span><span class="brand-name">FLOWBOARD</span></div><button id="collapse-btn" class="icon-btn" data-action="collapse" aria-label="Toggle sidebar" title="Toggle sidebar">${icon('panel')}</button></div>
      <button class="workspace-btn" data-action="workspaces" aria-label="Switch workspace"><span class="workspace-avatar">${escapeHTML(initials(w.name))}</span><span class="workspace-copy"><strong>${escapeHTML(w.name)}</strong><small>Workspace</small></span>${icon('chevronDown')}</button>
      <div class="nav-label">Workspace</div><nav class="nav-list" aria-label="Workspace navigation">${navItems.map(([page, label, name]) => `<button class="nav-btn ${activePage === page ? 'active' : ''}" data-action="navigate" data-page="${page}" title="${label}" aria-label="${label}" ${activePage === page ? 'aria-current="page"' : ''}>${icon(name)}<span>${label}</span></button>`).join('')}</nav>
      <div class="sidebar-bottom"><div class="local-status"><span class="status-dot"></span>${storageProblem ? 'Storage needs attention' : 'Local workspace'}</div></div>`;
    $('#app').classList.toggle('compact', state.prefs.compact);
    document.documentElement.dataset.theme = state.prefs.theme;
    const label = route.page === 'project' ? 'Project details' : navItems.find(n => n[0] === route.page)?.[1] || 'Overview';
    const me = w.members[0];
    $('#topbar').innerHTML = `<div class="crumbs"><button class="icon-btn mobile-toggle" data-action="drawer" aria-label="Open navigation">${icon('menu')}</button><span class="root-crumb">Workspace</span>${icon('chevronRight')}<strong>${escapeHTML(label)}</strong></div>
      <div class="top-actions"><button class="search-trigger" data-action="search" aria-label="Search workspace">${icon('search')}<span>Search anything</span><kbd>Ctrl K</kbd></button>
      <button class="icon-btn" data-action="notifications" aria-label="Notifications" title="Notifications">${icon('bell')}${unreadNotifications().length ? '<span class="notification-dot"></span>' : ''}</button>
      <span class="divider"></span><button class="profile-btn" data-action="profile" aria-label="Profile menu">${avatar(me)}${icon('chevronDown')}</button></div>`;
  }
  const isOpen = t => t.status !== 'Completed';
  const today = () => offsetDate(0);
  const dueSoon = t => isOpen(t) && t.due && t.due >= today() && t.due <= offsetDate(7);
  const attention = () => workspace().tasks.filter(t => isOpen(t) && t.due && (t.due < today() || (t.priority === 'High' && t.due <= offsetDate(7))))
    .sort((a, b) => a.due.localeCompare(b.due));
  const unreadNotifications = () => workspace().tasks.filter(t => isOpen(t) && t.due && t.due <= offsetDate(3) && !workspace().read.includes(t.id))
    .sort((a, b) => a.due.localeCompare(b.due));
  function dateTile(date) {
    return `<span class="date-tile"><small>${escapeHTML(formatDate(date, { month: 'short' }))}</small><strong>${escapeHTML(formatDate(date, { day: 'numeric' }))}</strong></span>`;
  }
  function overview() {
    const w = workspace();
    const active = w.projects.filter(p => p.status === 'Active');
    const metrics = [
      ['Active projects', active.length, 'Currently in motion', 'folder', '', 'navigate', 'data-page="projects"'],
      ['Completed tasks', w.tasks.filter(t => !isOpen(t)).length, 'Across all projects', 'circleCheck', 'green', 'task-filter', 'data-value="Completed"'],
      ['Pending tasks', w.tasks.filter(isOpen).length, 'Awaiting completion', 'layers', 'blue', 'task-filter', 'data-value="open"'],
      ['Upcoming deadlines', w.tasks.filter(dueSoon).length, 'In the next 7 days', 'calendar', 'amber', 'navigate', 'data-page="calendar"']
    ];
    const deadlines = w.tasks.filter(t => isOpen(t) && t.due && t.due >= today()).sort((a,b) => a.due.localeCompare(b.due)).slice(0, 4);
    const needs = attention().slice(0, 4);
    return pageHead('Workspace overview', 'Your projects, priorities, and progress at a glance.',
      `<div class="head-actions"><span class="date-badge">${icon('calendar')}${escapeHTML(new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' }))}</span>${btn('New project', 'new-project', 'plus', '', true)}</div>`) +
      `<section class="metrics" aria-label="Workspace metrics">${metrics.map(([label, value, note, name, tone, action, extra]) =>
        `<button class="metric" data-action="${action}" ${extra}><div class="metric-top"><span class="metric-icon ${tone}">${icon(name)}</span></div><div class="metric-value">${value}</div><div class="metric-label">${label}</div><div class="metric-note">${note}</div></button>`).join('')}</section>
      <div class="dashboard-grid">
        <section class="panel"><div class="panel-head"><h2>Project progress</h2><button class="text-btn" data-action="navigate" data-page="projects">View projects ${icon('arrow')}</button></div>
          <div class="project-list">${active.length ? active.slice(0, 5).map(p => `<button class="project-row" data-action="open-project" data-id="${escapeHTML(p.id)}">${projectMark(p)}<span class="row-copy"><span class="row-title">${escapeHTML(p.name)}</span><span class="row-sub" style="display:block">${w.tasks.filter(t => t.projectId === p.id).length} tasks</span></span>${progressBar(p)}</button>`).join('') : empty('No active projects', 'Create a project to get started.', 'folder')}</div></section>
        <section class="panel"><div class="panel-head"><h2>Upcoming deadlines</h2><button class="text-btn" data-action="navigate" data-page="calendar">Calendar ${icon('arrow')}</button></div>
          <div class="deadline-list">${deadlines.length ? deadlines.map(t => `<button class="deadline-row" data-action="edit-task" data-id="${escapeHTML(t.id)}">${dateTile(t.due)}<span class="row-copy"><span class="row-title">${escapeHTML(t.title)}</span><span class="row-sub" style="display:block">${escapeHTML(project(t.projectId)?.name || 'No project')}</span></span></button>`).join('') : empty('No upcoming deadlines', 'Dated tasks will appear here.', 'calendar')}</div></section>
        <section class="panel attention-panel"><div class="panel-head"><h2>Needs attention</h2><span class="pill ${needs.length ? 'medium' : 'done'}">${attention().length} tasks</span></div>
          ${needs.length ? `<div class="table-scroll"><table><thead><tr><th>Task</th><th>Priority</th><th>Due</th></tr></thead><tbody>${needs.map(t => `<tr><td><button class="task-link" data-action="edit-task" data-id="${escapeHTML(t.id)}">${escapeHTML(t.title)}</button><div class="row-sub">${escapeHTML(project(t.projectId)?.name || '')}</div></td><td>${pill(t.priority)}</td><td><span class="${t.due < today() ? 'pill overdue' : ''}">${escapeHTML(formatDate(t.due))}</span></td></tr>`).join('')}</tbody></table></div>` : empty('All caught up', 'No urgent or overdue tasks.', 'circleCheck')}</section>
        <section class="panel activity-panel"><div class="panel-head"><h2>Recent activity</h2>${icon('activity')}</div><div class="activity-list">
          ${w.activity.length ? w.activity.slice(0, 4).map(a => `<div class="activity-row"><span class="activity-icon">${icon(a.kind in iconPaths ? a.kind : 'activity')}</span><div class="row-copy"><p>${escapeHTML(a.text)}</p><div class="row-sub">${escapeHTML(timeAgo(a.time))}</div></div></div>`).join('') : empty('No activity yet', 'Workspace changes will appear here.', 'activity')}</div></section>
      </div>`;
  }
  const memberStack = ids => `<span class="avatar-stack">${(ids || []).map(member).filter(Boolean).map(avatar).join('')}</span>`;
  function projectsView() {
    const list = workspace().projects.filter(p => (p.name + ' ' + p.description).toLowerCase().includes(projectQuery.toLowerCase()));
    return pageHead('Projects', 'Organize work and track progress across your workspace.', btn('New project', 'new-project', 'plus', '', true)) +
      `<div class="toolbar"><label class="search-field">${icon('search')}<input id="project-query" aria-label="Search projects" placeholder="Search projects" value="${escapeHTML(projectQuery)}"></label></div>
      <div id="project-results">${projectCards(list)}</div>`;
  }
  function projectCards(list) {
    return list.length ? `<div class="project-grid">${list.map(p => `<article class="project-card"><div class="card-top">${projectMark(p)}<span class="pill ${p.status === 'Active' ? 'accent' : p.status === 'Completed' ? 'done' : ''}">${escapeHTML(p.status)}</span></div>
      <button class="task-link row-title" data-action="open-project" data-id="${escapeHTML(p.id)}">${escapeHTML(p.name)}</button>
      <p>${escapeHTML(p.description || 'No description yet.')}</p><div class="row-sub">Due ${escapeHTML(formatDate(p.due))}</div>
      ${progressBar(p)}<div class="card-footer">${memberStack(p.members)}<button class="text-btn" data-action="edit-project" data-id="${escapeHTML(p.id)}">${icon('pen')} Edit</button></div></article>`).join('')}</div>` : empty('No projects found', projectQuery ? 'Try a different search.' : 'Create your first project to begin.', 'folder');
  }
  function boardView(p = null) {
    const title = p ? p.name : 'My Tasks';
    const subtitle = p ? p.description || 'Manage tasks and progress for this project.' : 'Manage your tasks or switch assignees to see more.';
    const actions = p ? btn('Edit project', 'edit-project', 'pen', `data-id="${escapeHTML(p.id)}"`) + ' ' : '';
    return (p ? `<button class="text-btn" data-action="navigate" data-page="projects">${icon('chevronLeft')} All projects</button>` : '') +
      pageHead(title, subtitle, `<div class="head-actions">${actions}${btn('Add task', 'new-task', 'plus', p ? `data-project="${escapeHTML(p.id)}"` : '', true)}</div>`) +
      (p ? `<div class="toolbar">${projectMark(p)}<span class="pill accent">${escapeHTML(p.status)}</span><span class="muted">Due ${escapeHTML(formatDate(p.due))}</span>${memberStack(p.members)}</div>` : '') +
      `<div class="toolbar"><label class="search-field">${icon('search')}<input id="task-query" aria-label="Search tasks" placeholder="Search tasks" value="${escapeHTML(filters.query)}"></label>
      ${!p ? `<select id="filter-project" aria-label="Filter by project"><option value="all">All projects</option>${workspace().projects.map(x => option(x.id, x.name, filters.project)).join('')}</select>` : ''}
      <select id="filter-priority" aria-label="Filter by priority">${['all','High','Medium','Low'].map(v => option(v, v === 'all' ? 'All priorities' : v, filters.priority)).join('')}</select>
      <select id="filter-assignee" aria-label="Filter by assignee"><option value="all">All assignees</option>${workspace().members.map(m => option(m.id, m.name, filters.assignee)).join('')}</select>
      ${filters.status ? `<button class="text-btn" data-action="clear-status">Showing ${escapeHTML(filters.status)} ${icon('x')}</button>` : ''}</div>
      <div id="board-region">${boardColumns(p)}</div>`;
  }
  function option(value, label, selected) {
    return `<option value="${escapeHTML(value)}" ${String(value) === String(selected) ? 'selected' : ''}>${escapeHTML(label)}</option>`;
  }
  function boardColumns(p = null) {
    const query = filters.query.toLowerCase();
    const tasks = workspace().tasks.filter(t =>
      (!p || t.projectId === p.id) && (filters.project === 'all' || p || t.projectId === filters.project) &&
      (filters.priority === 'all' || t.priority === filters.priority) && (filters.assignee === 'all' || t.assignee === filters.assignee) &&
      (!filters.status || (filters.status === 'open' ? isOpen(t) : t.status === filters.status)) &&
      [t.title, t.description, ...(t.tags || []), project(t.projectId)?.name || ''].join(' ').toLowerCase().includes(query));
    const tabs = `<div class="mobile-board-tabs" aria-label="Task columns">${statuses.map(s => `<button class="column-tab ${s === mobileColumn ? 'selected' : ''}" data-action="mobile-column" data-status="${s}" aria-pressed="${s === mobileColumn}">${s}</button>`).join('')}</div>`;
    return tabs + `<div class="board" data-mobile-column="${mobileColumn}" aria-label="Kanban task board">${statuses.map((status, i) => {
      const list = tasks.filter(t => t.status === status);
      return `<section class="board-column" data-status="${status}"><div class="board-head"><span class="column-dot" style="--column-color:${columnColors[i]}"></span><h3>${status}</h3><span class="pill">${list.length}</span><button class="icon-btn" data-action="new-task" data-status="${status}" ${p ? `data-project="${escapeHTML(p.id)}"` : ''} aria-label="Add task to ${status}">${icon('plus')}</button></div>
      ${list.length ? list.map(t => `<article class="task-card" draggable="true" data-task-id="${escapeHTML(t.id)}"><div class="card-top" style="margin-bottom:7px">${pill(t.priority)}</div>
      <button class="task-link" data-action="edit-task" data-id="${escapeHTML(t.id)}">${escapeHTML(t.title)}</button>
      <div class="row-sub">${escapeHTML(project(t.projectId)?.name || '')}</div>
      <div>${(t.tags || []).map(tag => `<span class="tag">${escapeHTML(tag)}</span>`).join('')}</div>
      <div class="card-footer"><span class="row-sub">${escapeHTML(formatDate(t.due))}</span>${t.assignee && member(t.assignee) ? avatar(member(t.assignee)) : ''}</div></article>`).join('') : '<div class="empty" style="padding:18px 4px;font-size:12px">No tasks</div>'}</section>`;
    }).join('')}</div>`;
  }
  function calendarView() {
    const year = calendarMonth.getFullYear(), month = calendarMonth.getMonth();
    const first = new Date(year, month, 1);
    const start = new Date(year, month, 1 - first.getDay());
    const days = Math.ceil((first.getDay() + new Date(year, month + 1, 0).getDate()) / 7) * 7;
    const events = [
      ...workspace().tasks.filter(t => t.due).map(t => ({ date: t.due, title: t.title, action: 'edit-task', id: t.id })),
      ...workspace().projects.filter(p => p.due).map(p => ({ date: p.due, title: 'Project: ' + p.name, action: 'open-project', id: p.id }))
    ];
    const cells = Array.from({ length: days }, (_, i) => {
      const d = new Date(start); d.setDate(start.getDate() + i); const key = dateKey(d);
      return `<div class="day-cell ${d.getMonth() !== month ? 'outside' : ''}"><span class="day-number ${key === today() ? 'today' : ''}">${d.getDate()}</span>
        ${events.filter(e => e.date === key).map(e => `<button class="calendar-event" title="${escapeHTML(e.title)}" data-action="${e.action}" data-id="${escapeHTML(e.id)}">${escapeHTML(e.title)}</button>`).join('')}</div>`;
    }).join('');
    return pageHead('Calendar', 'See task deadlines and project milestones by month.', btn('Add task', 'new-task', 'plus', '', true)) +
      `<section class="panel calendar"><div class="panel-head"><h2>${escapeHTML(first.toLocaleDateString(undefined, { month: 'long', year: 'numeric' }))}</h2>
      <div class="toolbar" style="margin:0"><button class="icon-btn" data-action="month-prev" aria-label="Previous month">${icon('chevronLeft')}</button><button class="text-btn" data-action="month-today">Today</button><button class="icon-btn" data-action="month-next" aria-label="Next month">${icon('chevronRight')}</button></div></div>
      <div class="calendar-grid">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d => `<div class="weekday">${d}</div>`).join('')}${cells}</div></section>`;
  }
  function teamView() {
    return pageHead('Team', 'People and project assignments in this workspace.', btn('Add member', 'new-member', 'plus', '', true)) +
      `<div class="team-grid">${workspace().members.map(m => {
        const assigned = workspace().tasks.filter(t => t.assignee === m.id && isOpen(t)).length;
        return `<article class="project-card"><div class="card-top">${avatar(m)}<button class="text-btn" data-action="edit-member" data-id="${escapeHTML(m.id)}">${icon('pen')} Edit</button></div>
        <h2>${escapeHTML(m.name)}</h2><div class="row-sub">${escapeHTML(m.role)}</div><p>${assigned} open tasks</p>
        <button class="text-btn" data-action="member-tasks" data-id="${escapeHTML(m.id)}">View tasks ${icon('arrow')}</button></article>`;
      }).join('')}</div>`;
  }
  function settingsView() {
    return pageHead('Settings', 'Manage your workspace and local preferences.') +
      `<section class="settings-card"><h2>Workspace</h2><form id="workspace-settings" class="form-grid"><label>Workspace name<input name="name" maxlength="60" required value="${escapeHTML(workspace().name)}"></label><div><button class="btn primary" type="submit">Save workspace</button></div></form></section>
      <section class="settings-card"><h2>Appearance</h2><div class="form-grid"><label>Theme<select id="theme-setting">${option('light','Light',state.prefs.theme)}${option('dark','Dark',state.prefs.theme)}</select></label>
      <label style="display:flex;align-items:center"><input id="compact-setting" type="checkbox" ${state.prefs.compact ? 'checked' : ''}> Compact sidebar</label></div></section>
      <section class="settings-card"><h2>Local data</h2><p class="muted" style="margin-bottom:12px">Workspace data is stored in this browser. Export a backup before resetting.</p><div class="toolbar" style="margin:0">
      ${btn('Export backup', 'export', 'download')}${btn('Restore backup', 'restore', 'refresh')}${btn('Reset demo data', 'reset', 'refresh')}
      <input type="file" id="restore-file" accept=".json,application/json" hidden></div></section>`;
  }
  function render() {
    renderShell();
    const views = { overview, projects: projectsView, tasks: () => boardView(), project: () => boardView(project(route.id)), calendar: calendarView, team: teamView, settings: settingsView };
    $('#main').innerHTML = (views[route.page] || overview)();
    document.title = 'FLOWBOARD — ' + (route.page === 'project' ? project(route.id)?.name || 'Project' : navItems.find(n => n[0] === route.page)?.[1] || 'Overview');
  }
  function showDialog(title, content) {
    closePopover();
    const dialog = $('#dialog');
    if (!dialog.open) dialogReturnFocus = document.activeElement;
    dialog.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${escapeHTML(title)}</h2><button class="icon-btn" data-action="close-dialog" aria-label="Close dialog">${icon('x')}</button></div>${content}`;
    if (!dialog.open) dialog.showModal();
    const first = $('[autofocus]', dialog) || $('input:not([type="hidden"]), textarea, select, button:not(.icon-btn)', dialog);
    first?.focus();
  }
  function closeDialog() { if ($('#dialog').open) $('#dialog').close(); }
  const formActions = (label, deleteAction = '') => `<div class="form-actions">${deleteAction ? `<button type="button" class="btn" style="margin-right:auto;color:var(--red)" data-action="${deleteAction}">${icon('trash')} Delete</button>` : ''}<button type="button" class="btn" data-action="close-dialog">Cancel</button><button type="submit" class="btn primary">${escapeHTML(label)}</button></div>`;
  const field = (label, name, value = '', attrs = '') => `<label>${label}<input name="${name}" value="${escapeHTML(value)}" ${attrs}></label>`;
  const selectField = (label, name, options) => `<label>${label}<select name="${name}">${options}</select></label>`;
  function projectForm(id = '') {
    const p = id ? project(id) : null;
    if (id && !p) return toast('Project not found.');
    const colorNames = ['Violet','Ocean','Copper','Forest','Berry','Indigo'];
    const icons = [['folder','Folder'],['globe','Website'],['box','Product'],['pen','Design'],['chart','Analytics'],['layers','Layers']];
    showDialog(p ? 'Edit project' : 'Create project', `<form id="project-form" data-id="${escapeHTML(id)}" class="form-grid">
      ${field('Project name','name',p?.name || '', 'required maxlength="80" autofocus')}
      <label>Description<textarea name="description" maxlength="500">${escapeHTML(p?.description || '')}</textarea></label>
      <div class="form-row">${field('Deadline','due',p?.due || offsetDate(14),'type="date" required')}
      ${selectField('Status','status',['Active','Paused','Completed'].map(v => option(v,v,p?.status || 'Active')).join(''))}</div>
      <div class="form-row">${selectField('Color','color',colors.map((c,i) => option(c,colorNames[i],p?.color || colors[0])).join(''))}
      ${selectField('Icon','icon',icons.map(([v,n]) => option(v,n,p?.icon || 'folder')).join(''))}</div>
      <fieldset class="member-options"><legend>Project members</legend>${workspace().members.map(m => `<label><input type="checkbox" name="members" value="${escapeHTML(m.id)}" ${p?.members?.includes(m.id) ? 'checked' : ''}> ${escapeHTML(m.name)}</label>`).join('')}</fieldset>
      ${formActions(p ? 'Save project' : 'Create project', p ? 'delete-project' : '')}</form>`);
  }
  function taskForm(id = '', projectId = '', status = 'To Do') {
    const t = id ? task(id) : null;
    if (id && !t) return toast('Task not found.');
    if (!workspace().projects.length) {
      showDialog('Create a project first', `<p class="dialog-note">Tasks belong to projects. Create a project to add your first task.</p><div class="form-actions">${btn('Create project','new-project','plus','',true)}</div>`);
      return;
    }
    const selectedProject = t?.projectId || (project(projectId) ? projectId : workspace().projects[0].id);
    showDialog(t ? 'Edit task' : 'Create task', `<form id="task-form" data-id="${escapeHTML(id)}" class="form-grid">
      ${field('Task title','title',t?.title || '', 'required maxlength="100" autofocus')}
      ${selectField('Project','projectId',workspace().projects.map(p => option(p.id,p.name,selectedProject)).join(''))}
      <div class="form-row">${selectField('Status','status',statuses.map(s => option(s,s,t?.status || status)).join(''))}
      ${selectField('Priority','priority',['Low','Medium','High'].map(v => option(v,v,t?.priority || 'Medium')).join(''))}</div>
      <div class="form-row">${field('Due date','due',t?.due || '', 'type="date"')}
      ${selectField('Assignee','assignee',option('','Unassigned',t?.assignee || '') + workspace().members.map(m => option(m.id,m.name,t?.assignee || (!t && route.page === 'tasks' ? workspace().members[0]?.id : ''))).join(''))}</div>
      <label>Description<textarea name="description" maxlength="1000">${escapeHTML(t?.description || '')}</textarea></label>
      ${field('Tags (comma separated)','tags',(t?.tags || []).join(', '),'maxlength="200"')}
      ${formActions(t ? 'Save task' : 'Create task', t ? 'delete-task' : '')}</form>`);
  }
  function memberForm(id = '') {
    const m = id ? member(id) : null;
    if (id && !m) return toast('Member not found.');
    showDialog(m ? 'Edit member' : 'Add member', `<form id="member-form" data-id="${escapeHTML(id)}" class="form-grid">
      ${field('Name','name',m?.name || '', 'required maxlength="60" autofocus')}
      ${field('Role','role',m?.role || '', 'required maxlength="60"')}
      ${formActions(m ? 'Save member' : 'Add member')}</form>`);
  }
  function confirmDialog(title, message, label, callback) {
    pendingConfirm = callback;
    showDialog(title, `<p class="dialog-note">${escapeHTML(message)}</p><div class="form-actions"><button class="btn" data-action="close-dialog">Cancel</button><button class="btn danger" data-action="confirm">${escapeHTML(label)}</button></div>`);
  }
  function workspaceDialog() {
    showDialog('Workspaces', `<div class="search-results">${state.workspaces.map(w => `<button class="menu-item" data-action="switch-workspace" data-id="${escapeHTML(w.id)}"><span class="workspace-avatar">${escapeHTML(initials(w.name))}</span><span class="row-copy">${escapeHTML(w.name)}</span>${w.id === state.current ? icon('circleCheck') : ''}</button>`).join('')}</div>
      <div class="menu-sep"></div><form id="new-workspace-form" class="form-grid">${field('New workspace name','name','','required maxlength="60"')}<div><button class="btn primary" type="submit">${icon('plus')} Create workspace</button></div></form>`);
  }
  function searchDialog() {
    showDialog('Search workspace', `<label class="search-field">${icon('search')}<input id="global-query" aria-label="Search workspace" placeholder="Search projects, tasks, or pages" autofocus></label><div id="search-results" class="search-results">${searchResults('')}</div>`);
  }
  function searchResults(query) {
    const q = query.trim().toLowerCase();
    const results = [
      ...navItems.map(([page, label, name]) => ({ label, name, action: 'search-page', id: page, type: 'Page' })),
      ...workspace().projects.map(p => ({ label: p.name, name: 'folder', action: 'open-project', id: p.id, type: 'Project' })),
      ...workspace().tasks.map(t => ({ label: t.title, name: 'check', action: 'edit-task', id: t.id, type: 'Task' }))
    ].filter(r => r.label.toLowerCase().includes(q)).slice(0, 12);
    return results.length ? results.map(r => `<button class="menu-item" data-action="${r.action}" data-id="${escapeHTML(r.id)}">${icon(r.name)}<span class="row-copy">${escapeHTML(r.label)}</span><span class="pill">${r.type}</span></button>`).join('') : empty('No results','Try another search.','search');
  }
  function closePopover() {
    $('#popover-root').innerHTML = '';
    currentPopover?.setAttribute('aria-expanded', 'false');
    currentPopover = null;
  }
  function showPopover(anchor, content) {
    if (currentPopover === anchor) { closePopover(); return; }
    closePopover();
    currentPopover = anchor;
    anchor.setAttribute('aria-expanded', 'true');
    $('#popover-root').innerHTML = `<div class="popover">${content}</div>`;
    const el = $('.popover'), rect = anchor.getBoundingClientRect();
    el.style.top = Math.max(8, Math.min(rect.bottom + 8, window.innerHeight - el.offsetHeight - 8)) + 'px';
    el.style.left = Math.max(8, Math.min(rect.right - el.offsetWidth, window.innerWidth - el.offsetWidth - 8)) + 'px';
  }
  function notificationsMenu(anchor) {
    const list = unreadNotifications();
    showPopover(anchor, `<div class="menu-heading">Notifications</div>${list.length ? list.map(t => `<button class="menu-item" data-action="notification-task" data-id="${escapeHTML(t.id)}">${icon('clock')}<span class="row-copy"><strong>${escapeHTML(t.title)}</strong><span class="row-sub" style="display:block">${t.due < today() ? 'Overdue' : 'Due ' + escapeHTML(formatDate(t.due))}</span></span></button>`).join('') + '<div class="menu-sep"></div><button class="menu-item" data-action="read-all">Mark all as read</button>' : '<div class="empty" style="padding:18px">No unread notifications</div>'}`);
  }
  function profileMenu(anchor) {
    const m = workspace().members[0];
    showPopover(anchor, `<div class="menu-heading">${escapeHTML(m?.name || 'Workspace profile')}</div>
      ${m ? `<button class="menu-item" data-action="edit-member" data-id="${escapeHTML(m.id)}">${icon('user')} Edit profile</button>` : ''}
      <button class="menu-item" data-action="navigate" data-page="settings">${icon('settings')} Settings</button>
      <button class="menu-item" data-action="toggle-theme">${icon('layout')} Switch to ${state.prefs.theme === 'light' ? 'dark' : 'light'} theme</button>`);
  }
  function commit(message) {
    closePopover();
    const saved = save();
    render();
    if (saved && message) toast(message);
  }
  function resetFilters() { filters = { query: '', project: 'all', priority: 'all', assignee: 'all' }; }
  function go(page, id = '') {
    closeDialog();
    navigate(page, id);
  }
  function removeTask(id) {
    const t = task(id);
    if (!t) return;
    confirmDialog('Delete task?', `“${t.title}” will be permanently deleted.`, 'Delete task', () => {
      workspace().tasks = workspace().tasks.filter(x => x.id !== id);
      workspace().read = workspace().read.filter(x => x !== id);
      log('Deleted task ' + t.title, 'trash');
      commit('Task deleted');
    });
  }
  function removeProject(id) {
    const p = project(id);
    if (!p) return;
    const count = workspace().tasks.filter(t => t.projectId === id).length;
    confirmDialog('Delete project?', `“${p.name}” and its ${count} associated tasks will be permanently deleted.`, 'Delete project', () => {
      const removed = new Set(workspace().tasks.filter(t => t.projectId === id).map(t => t.id));
      workspace().tasks = workspace().tasks.filter(t => t.projectId !== id);
      workspace().read = workspace().read.filter(x => !removed.has(x));
      workspace().projects = workspace().projects.filter(x => x.id !== id);
      log('Deleted project ' + p.name, 'trash');
      if (route.page === 'project' && route.id === id) go('projects');
      commit('Project deleted');
    });
  }
  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = 'flowboard-backup-' + today() + '.json';
    document.body.append(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('Backup downloaded');
  }
  function validateBackup(data) {
    const validId = id => typeof id === 'string' && /^[a-zA-Z0-9_-]{1,80}$/.test(id);
    const validText = (s, max) => typeof s === 'string' && s.length <= max;
    const validDate = s => s === '' || (typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(parseDate(s).getTime()) && dateKey(parseDate(s)) === s);
    const uniqueIds = list => Array.isArray(list) && list.every(x => x && validId(x.id)) && new Set(list.map(x => x.id)).size === list.length;
    if (!data || data.version !== 1 || !uniqueIds(data.workspaces) || !data.workspaces.length ||
      !data.workspaces.some(w => w.id === data.current)) throw new Error('Invalid workspace backup.');
    for (const w of data.workspaces) {
      if (!validText(w.name, 60) || !w.name.trim() || !uniqueIds(w.members) || !w.members.length ||
        !uniqueIds(w.projects) || !uniqueIds(w.tasks) || !Array.isArray(w.activity) || !Array.isArray(w.read)) throw new Error('Invalid workspace data.');
      const memberIds = new Set(w.members.map(m => m.id)), projectIds = new Set(w.projects.map(p => p.id));
      if (!w.members.every(m => validText(m.name, 60) && validText(m.role, 60) && colors.includes(m.color)) ||
        !w.projects.every(p => validText(p.name, 80) && validText(p.description, 500) && validDate(p.due) &&
          colors.includes(p.color) && ['Active','Paused','Completed'].includes(p.status) &&
          ['folder','globe','box','pen','chart','layers'].includes(p.icon) && Array.isArray(p.members) && p.members.every(id => memberIds.has(id))) ||
        !w.tasks.every(t => validText(t.title, 100) && validText(t.description, 1000) && validDate(t.due) &&
          projectIds.has(t.projectId) && (t.assignee === '' || memberIds.has(t.assignee)) && statuses.includes(t.status) &&
          ['Low','Medium','High'].includes(t.priority) && Array.isArray(t.tags) && t.tags.every(tag => validText(tag, 200))) ||
        !w.activity.every(a => a && validText(a.text, 500) && Number.isFinite(a.time) && typeof a.kind === 'string') ||
        !w.read.every(validId)) throw new Error('Invalid project or task data.');
    }
    data.prefs = { theme: data.prefs?.theme === 'dark' ? 'dark' : 'light', compact: !!data.prefs?.compact };
    return data;
  }
  async function restoreBackup(file) {
    if (!file) return;
    try {
      if (file.size > 5 * 1024 * 1024) throw new Error('Backup exceeds the 5 MB limit.');
      const restored = validateBackup(JSON.parse(await file.text()));
      confirmDialog('Restore backup?', 'This replaces all current workspaces and preferences with the selected backup.', 'Restore backup', () => {
        state = restored; resetFilters(); projectQuery = ''; go('overview'); commit('Backup restored');
      });
    } catch (error) {
      toast(error instanceof SyntaxError ? 'The selected file is not valid JSON.' : error.message || 'Unable to restore backup.');
    }
  }
  document.addEventListener('click', event => {
    const target = event.target.closest('[data-action]');
    if (currentPopover && !event.target.closest('.popover') && target !== currentPopover) closePopover();
    if (!target) return;
    const { action, id, page, status, project: projectId, value } = target.dataset;
    switch (action) {
      case 'drawer':
        $('#app').classList.add('drawer-open'); $('#scrim').hidden = false; break;
      case 'collapse':
        state.prefs.compact = !state.prefs.compact; commit(); break;
      case 'navigate':
        if (page === 'tasks') { resetFilters(); filters.assignee = workspace().members[0]?.id || 'all'; }
        if (page === 'projects') projectQuery = '';
        go(page); break;
      case 'open-project':
        if (project(id)) { resetFilters(); go('project', id); } break;
      case 'search-page':
        if (id === 'tasks') { resetFilters(); filters.assignee = workspace().members[0]?.id || 'all'; }
        go(id); break;
      case 'task-filter':
        resetFilters(); filters.status = value; go('tasks'); break;
      case 'member-tasks':
        resetFilters(); filters.assignee = id; go('tasks'); break;
      case 'clear-status':
        delete filters.status; render(); break;
      case 'mobile-column':
        if (statuses.includes(status)) {
          mobileColumn = status;
          $('#board-region').innerHTML = boardColumns(route.page === 'project' ? project(route.id) : null);
        } break;
      case 'workspaces': workspaceDialog(); break;
      case 'switch-workspace':
        if (state.workspaces.some(w => w.id === id)) {
          state.current = id; resetFilters(); projectQuery = ''; go('overview'); commit('Workspace switched');
        } break;
      case 'search': searchDialog(); break;
      case 'notifications': notificationsMenu(target); break;
      case 'profile': profileMenu(target); break;
      case 'notification-task':
        if (!workspace().read.includes(id)) workspace().read.push(id);
        save(); renderShell(); taskForm(id); break;
      case 'read-all':
        workspace().read.push(...unreadNotifications().map(t => t.id));
        commit('Notifications marked as read'); break;
      case 'toggle-theme':
        state.prefs.theme = state.prefs.theme === 'light' ? 'dark' : 'light'; commit('Theme updated'); break;
      case 'new-project': projectForm(); break;
      case 'edit-project': projectForm(id); break;
      case 'delete-project': removeProject($('#project-form')?.dataset.id); break;
      case 'new-task': taskForm('', projectId || (route.page === 'project' ? route.id : ''), status || 'To Do'); break;
      case 'edit-task': taskForm(id); break;
      case 'delete-task': removeTask($('#task-form')?.dataset.id); break;
      case 'new-member': memberForm(); break;
      case 'edit-member': memberForm(id); break;
      case 'close-dialog': closeDialog(); break;
      case 'confirm': {
        const callback = pendingConfirm; pendingConfirm = null; closeDialog(); callback?.(); break;
      }
      case 'month-prev':
      case 'month-next':
        calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + (action === 'month-next' ? 1 : -1), 1); render(); break;
      case 'month-today':
        calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1); render(); break;
      case 'export': exportData(); break;
      case 'restore': $('#restore-file')?.click(); break;
      case 'reset':
        confirmDialog('Reset all local data?', 'All workspaces, projects, tasks, and preferences in this browser will be replaced with the demo workspace.', 'Reset data', () => {
          state = freshState(); resetFilters(); projectQuery = ''; go('overview'); commit('Demo workspace restored');
        }); break;
    }
  });
  $('#scrim').addEventListener('click', closeDrawer);
  $('#dialog').addEventListener('close', () => {
    pendingConfirm = null;
    if (dialogReturnFocus?.isConnected) dialogReturnFocus.focus();
    dialogReturnFocus = null;
  });
  document.addEventListener('submit', event => {
    const form = event.target;
    if (!['project-form','task-form','member-form','new-workspace-form','workspace-settings'].includes(form.id)) return;
    event.preventDefault();
    const data = new FormData(form);
    const str = key => String(data.get(key) || '').trim();
    const required = form.id === 'task-form' ? ['title'] : form.id === 'member-form' ? ['name','role'] : ['name'];
    for (const key of required) {
      const input = form.elements.namedItem(key);
      if (!str(key)) { input.setCustomValidity('Please enter a non-empty value.'); input.reportValidity(); return; }
    }
    if (form.id === 'project-form') {
      const id = form.dataset.id;
      const values = { name: str('name'), description: str('description'), due: str('due'),
        status: ['Active','Paused','Completed'].includes(str('status')) ? str('status') : 'Active',
        color: safeColor(str('color')), icon: str('icon'),
        members: data.getAll('members').filter(x => member(x)) };
      if (id && project(id)) { Object.assign(project(id), values); log('Updated project ' + values.name, 'pen'); }
      else if (!id) { workspace().projects.push({ id: uid(), ...values }); log('Created project ' + values.name, 'folder'); }
      else return toast('Project not found.');
      closeDialog(); commit(id ? 'Project updated' : 'Project created');
    } else if (form.id === 'task-form') {
      const id = form.dataset.id;
      if (!project(str('projectId')) || !statuses.includes(str('status'))) return toast('Select a valid project and status.');
      const values = { title: str('title'), projectId: str('projectId'), status: str('status'),
        priority: ['Low','Medium','High'].includes(str('priority')) ? str('priority') : 'Medium',
        due: str('due'), assignee: member(str('assignee')) ? str('assignee') : '',
        description: str('description'), tags: [...new Set(str('tags').split(',').map(x => x.trim()).filter(Boolean))].slice(0, 12),
        updated: Date.now() };
      if (id && task(id)) {
        const old = task(id);
        if (old.due !== values.due) workspace().read = workspace().read.filter(x => x !== id);
        const moved = old.status !== values.status;
        Object.assign(old, values);
        log(moved ? 'Moved ' + values.title + ' to ' + values.status : 'Updated ' + values.title, moved ? 'columns' : 'pen');
      } else if (!id) { workspace().tasks.push({ id: uid(), ...values }); log('Created task ' + values.title, 'check'); }
      else return toast('Task not found.');
      mobileColumn = values.status;
      closeDialog(); commit(id ? 'Task updated' : 'Task created');
    } else if (form.id === 'member-form') {
      const id = form.dataset.id;
      if (id && member(id)) Object.assign(member(id), { name: str('name'), role: str('role') });
      else if (!id) workspace().members.push({ id: uid(), name: str('name'), role: str('role'), color: colors[workspace().members.length % colors.length] });
      else return toast('Member not found.');
      log((id ? 'Updated member ' : 'Added member ') + str('name'), 'users');
      closeDialog(); commit(id ? 'Member updated' : 'Member added');
    } else if (form.id === 'new-workspace-form') {
      const id = uid();
      state.workspaces.push({ id, name: str('name'), projects: [], tasks: [], activity: [], read: [],
        members: [{ id: uid(), name: 'Alex Morgan', role: 'Workspace admin', color: colors[0] }] });
      state.current = id; resetFilters(); go('overview'); commit('Workspace created');
    } else {
      workspace().name = str('name'); log('Updated workspace settings', 'settings'); commit('Workspace saved');
    }
  });
  document.addEventListener('input', event => {
    const el = event.target;
    if (el.setCustomValidity) el.setCustomValidity('');
    if (el.id === 'task-query') {
      filters.query = el.value;
      $('#board-region').innerHTML = boardColumns(route.page === 'project' ? project(route.id) : null);
    } else if (el.id === 'project-query') {
      projectQuery = el.value;
      const list = workspace().projects.filter(p => (p.name + ' ' + p.description).toLowerCase().includes(projectQuery.toLowerCase()));
      $('#project-results').innerHTML = projectCards(list);
    } else if (el.id === 'global-query') {
      $('#search-results').innerHTML = searchResults(el.value);
    }
  });
  document.addEventListener('change', event => {
    const el = event.target;
    if (el.id === 'restore-file') {
      const file = el.files[0]; el.value = ''; restoreBackup(file); return;
    }
    const mapping = { 'filter-project': 'project', 'filter-priority': 'priority', 'filter-assignee': 'assignee' };
    if (mapping[el.id]) {
      filters[mapping[el.id]] = el.value;
      $('#board-region').innerHTML = boardColumns(route.page === 'project' ? project(route.id) : null);
    } else if (el.id === 'theme-setting') {
      state.prefs.theme = el.value === 'dark' ? 'dark' : 'light'; commit('Theme updated');
    } else if (el.id === 'compact-setting') {
      state.prefs.compact = el.checked; commit('Sidebar preference saved');
    }
  });
  document.addEventListener('keydown', event => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault(); searchDialog();
    }
    if (event.key === 'Escape') { closePopover(); closeDrawer(); }
  });
  document.addEventListener('dragstart', event => {
    const card = event.target.closest('[data-task-id]');
    if (!card) return;
    dragId = card.dataset.taskId;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragId);
    card.classList.add('dragging');
  });
  function clearDrag() {
    $$('.drag-over').forEach(el => el.classList.remove('drag-over'));
    $$('.dragging').forEach(el => el.classList.remove('dragging'));
    dragId = null;
  }
  document.addEventListener('dragover', event => {
    const column = event.target.closest('.board-column');
    if (!column || !dragId) return;
    event.preventDefault(); event.dataTransfer.dropEffect = 'move';
    $$('.board-column.drag-over').filter(el => el !== column).forEach(el => el.classList.remove('drag-over'));
    column.classList.add('drag-over');
  });
  document.addEventListener('dragleave', event => {
    const column = event.target.closest('.board-column');
    if (column && !column.contains(event.relatedTarget)) column.classList.remove('drag-over');
  });
  document.addEventListener('drop', event => {
    const column = event.target.closest('.board-column');
    if (!column || !dragId) { clearDrag(); return; }
    event.preventDefault();
    const t = task(dragId), status = column.dataset.status;
    clearDrag();
    if (t && statuses.includes(status) && t.status !== status) {
      t.status = status; t.updated = Date.now();
      log('Moved ' + t.title + ' to ' + status, 'columns');
      commit('Task moved to ' + status);
    }
  });
  document.addEventListener('dragend', clearDrag);
  window.addEventListener('hashchange', () => { readRoute(); closePopover(); closeDrawer(); render(); window.scrollTo(0, 0); });
  window.addEventListener('storage', event => {
    if (event.key !== storageKey) return;
    closeDialog(); closePopover(); state = loadState(); resetFilters(); readRoute(); render();
    toast('Workspace updated in another tab');
  });
  readRoute();
  if (route.page === 'tasks') filters.assignee = workspace().members[0]?.id || 'all';
  render();
  if (storageProblem) toast('Saved data could not be loaded. Export or reset data in Settings.');
  else save();
})();
