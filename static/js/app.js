/* ===============================
   THEME MANAGEMENT
=================================*/

function initTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeLabel(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';

  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
  updateThemeLabel(next);
}

function updateThemeLabel(theme) {
  const label = document.getElementById('theme-label');
  if (label) {
    label.textContent = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
  }
}


/* ===============================
   SIDEBAR (Django Compatible)
=================================*/

function toggleSidebar() {
  document.querySelector('.sidebar')?.classList.toggle('open');
}

function renderSidebar(active = 'dashboard') {

  // IMPORTANT:
  // Make sure this "urls" object is defined in base.html BEFORE loading app.js

  const navItems = [
    { href: urls.dashboard, label: 'Dashboard', icon: '🏠', key: 'dashboard' },
    { href: urls.expenses, label: 'All Expenses', icon: '📋', key: 'expenses' },
    { href: urls.addExpense, label: 'Add Expense', icon: '➕', key: 'add_expense' },
    { href: urls.categories, label: 'Categories', icon: '🏷️', key: 'categories' },
    { href: urls.budget, label: 'Budget', icon: '💰', key: 'budget' },
    { href: urls.monthlyReport, label: 'Monthly Report', icon: '📊', key: 'monthly_report' },
    { href: urls.analytics, label: 'Analytics', icon: '📈', key: 'analytics' },
    { href: urls.export, label: 'Export', icon: '⬇️', key: 'export' },
    { href: urls.profile, label: 'Profile', icon: '👤', key: 'profile' },
  ];

  return `
    <aside class="sidebar">
      ${navItems.map(item => `
        <a href="${item.href.startsWith('/') ? item.href : '/' + item.href}" 
           class="nav-item ${active === item.key ? 'active' : ''}">
          <span>${item.icon}</span>
          <span>${item.label}</span>
        </a>
      `).join('')}
    </aside>
  `;
}


/* ===============================
   TOPBAR
=================================*/

function renderTopbar(title) {
  return `
    <header class="topbar">
      <div style="display:flex;align-items:center;gap:12px">
        <button onclick="toggleSidebar()" 
                style="display:none;background:none;border:none;
                       color:var(--text);font-size:20px;cursor:pointer"
                id="menu-btn">☰</button>
        <h1 class="topbar-title">${title}</h1>
      </div>

      <div class="topbar-right">
        <div class="avatar">RK</div>
      </div>
    </header>
  `;
}


/* ===============================
   MODAL
=================================*/

function openModal(id) {
  document.getElementById(id)?.classList.add('active');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}


/* ===============================
   TOAST NOTIFICATIONS
=================================*/

function showToast(message, type = 'success') {

  const colors = {
    success: '#22d3a5',
    error: '#f05a7e',
    warning: '#f0a05a'
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '⚠'
  };

  const toast = document.createElement('div');

  toast.style.cssText = `
    position:fixed;
    bottom:24px;
    right:24px;
    z-index:9999;
    background:var(--card);
    border:1px solid ${colors[type]}44;
    color:${colors[type]};
    padding:12px 20px;
    border-radius:10px;
    font-size:14px;
    font-weight:500;
    box-shadow:0 8px 24px rgba(0,0,0,0.3);
    display:flex;
    align-items:center;
    gap:8px;
  `;

  toast.innerHTML = `
    <span style="font-size:16px">${icons[type]}</span>
    ${message}
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}


/* ===============================
   FORMAT HELPERS
=================================*/

function formatCurrency(amount, symbol = '₹') {
  return symbol + Number(amount).toLocaleString('en-IN', {
    minimumFractionDigits: 2
  });
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}


/* ===============================
   INIT ON LOAD
=================================*/

document.addEventListener('DOMContentLoaded', () => {

  initTheme();

  // Mobile menu button visibility
  if (window.innerWidth <= 900) {
    const btn = document.getElementById('menu-btn');
    if (btn) btn.style.display = 'block';
  }

});