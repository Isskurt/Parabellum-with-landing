/* =====================================================================
   PARABELLUM ISOS — App Interactivity (vanilla JS)
   ===================================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ---------------- Sidebar toggle (mobile) ---------------- */
  const sidebar   = document.querySelector('.sidebar');
  const hamburger = document.querySelector('.hamburger');
  const backdrop  = document.querySelector('.backdrop');
  const openNav  = () => { sidebar?.classList.add('open');  backdrop?.classList.add('show'); };
  const closeNav = () => { sidebar?.classList.remove('open'); backdrop?.classList.remove('show'); };
  hamburger?.addEventListener('click', () => sidebar?.classList.contains('open') ? closeNav() : openNav());
  backdrop?.addEventListener('click', closeNav);
  document.querySelectorAll('.sidebar__nav .nav-link').forEach(a => {
    a.addEventListener('click', () => { if (window.innerWidth < 992) closeNav(); });
  });

  /* ---------------- Live clock ---------------- */
  const clockEl = document.getElementById('liveClock');
  const dateEl  = document.getElementById('liveDate');
  function tick() {
    const now = new Date();
    if (clockEl) clockEl.textContent = now.toLocaleTimeString('en-PH', { hour:'2-digit', minute:'2-digit', second:'2-digit' });
    if (dateEl)  dateEl.textContent  = now.toLocaleDateString('en-PH', { weekday:'long', year:'numeric', month:'long', day:'numeric' });
  }
  if (clockEl || dateEl) { tick(); setInterval(tick, 1000); }

  /* ---------------- Tooltips ---------------- */
  document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(el => new bootstrap.Tooltip(el));

  /* ---------------- Toast helper ---------------- */
  window.showToast = function (msg, tone = 'primary', icon = 'bi-check-circle-fill') {
    let host = document.getElementById('toastHost');
    if (!host) {
      host = document.createElement('div');
      host.id = 'toastHost';
      host.className = 'toast-container position-fixed bottom-0 end-0 p-3';
      host.style.zIndex = '1090';
      document.body.appendChild(host);
    }
    const colors = { primary:'#b11217', success:'#1f9d55', warning:'#e6a817', danger:'#c0392b', info:'#2b6cb0' };
    const el = document.createElement('div');
    el.className = 'toast align-items-center border-0 show';
    el.style.cssText = `background:#fff;border-left:4px solid ${colors[tone]||colors.primary};box-shadow:0 8px 24px rgba(0,0,0,.14);border-radius:10px;min-width:280px;`;
    el.innerHTML = `<div class="d-flex">
        <div class="toast-body d-flex align-items-center gap-2" style="color:#1f2329;font-weight:500;">
          <i class="bi ${icon}" style="color:${colors[tone]||colors.primary};font-size:1.1rem;"></i> ${msg}
        </div>
        <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>`;
    host.appendChild(el);
    const t = new bootstrap.Toast(el, { delay: 3200 });
    t.show();
    el.addEventListener('hidden.bs.toast', () => el.remove());
  };

  /* ---------------- Generic table search ---------------- */
  document.querySelectorAll('[data-table-search]').forEach(input => {
    const target = document.querySelector(input.getAttribute('data-table-search'));
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase().trim();
      target?.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  });

  /* ---------------- Generic column filter (data-filter on selects) ---------------- */
  document.querySelectorAll('[data-filter-target]').forEach(sel => {
    const target = document.querySelector(sel.getAttribute('data-filter-target'));
    const col = parseInt(sel.getAttribute('data-filter-col'), 10);
    sel.addEventListener('change', () => {
      const v = sel.value.toLowerCase();
      target?.querySelectorAll('tbody tr').forEach(row => {
        const cell = row.children[col];
        const text = (cell?.textContent || '').toLowerCase();
        row.style.display = (!v || text.includes(v)) ? '' : 'none';
      });
    });
  });

  /* ---------------- View buttons → demo modal / toast ---------------- */
  document.querySelectorAll('[data-demo-action]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.getAttribute('data-demo-action');
      showToast(`${action} — sample action (prototype)`, 'info', 'bi-info-circle-fill');
    });
  });

  /* ---------------- Forms: Bootstrap validation + demo submit ---------------- */
  document.querySelectorAll('.needs-validation').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        e.stopPropagation();
        form.classList.add('was-validated');
        return;
      }
      form.classList.add('was-validated');
      const msg = form.getAttribute('data-success-msg') || 'Saved successfully';
      showToast(msg, 'success');
      const modalEl = form.closest('.modal');
      if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
      if (form.hasAttribute('data-reset')) { form.reset(); form.classList.remove('was-validated'); }
    });
  });

  /* ---------------- Password visibility toggle ---------------- */
  document.querySelectorAll('[data-pw-toggle]').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const input = document.querySelector(toggle.getAttribute('data-pw-toggle'));
      if (!input) return;
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      toggle.querySelector('i')?.classList.toggle('bi-eye', !show);
      toggle.querySelector('i')?.classList.toggle('bi-eye-slash', show);
    });
  });

  /* ---------------- Login submit → go to dashboard ---------------- */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!loginForm.checkValidity()) { loginForm.classList.add('was-validated'); return; }
      const btn = document.getElementById('loginBtn');
      if (btn) {
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span> Signing in…';
      }
      setTimeout(() => { window.location.href = 'dashboard.html'; }, 900);
    });
  }

  /* ---------------- Forecasting: generate forecast ---------------- */
  const fcForm = document.getElementById('forecastForm');
  if (fcForm) {
    fcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const material = document.getElementById('fcMaterial')?.value || 'Steel Bar';
      const past = parseFloat(document.getElementById('fcPast')?.value) || 0;
      const txn  = parseFloat(document.getElementById('fcTxn')?.value) || 0;
      const stock= parseFloat(document.getElementById('fcStock')?.value) || 0;
      const proj = parseFloat(document.getElementById('fcProjects')?.value) || 0;

      // Simple illustrative MLR-style equation (prototype only):
      // ŷ = β0 + β1·past + β2·txn + β3·projects − β4·stock
      const b0=12, b1=0.62, b2=1.45, b3=9.5, b4=0.18;
      let predicted = Math.round(b0 + b1*past + b2*txn + b3*proj - b4*stock);
      if (predicted < 0) predicted = 0;
      const reorder = Math.max(0, Math.round(predicted - stock));
      const conf = Math.min(96, 78 + Math.round((proj*1.5) + (txn>30?6:3))) + '%';

      document.getElementById('resMaterial') && (document.getElementById('resMaterial').textContent = material);
      document.getElementById('resPredicted') && (document.getElementById('resPredicted').textContent = predicted + ' pcs');
      document.getElementById('resStock') && (document.getElementById('resStock').textContent = stock + ' pcs');
      document.getElementById('resReorder') && (document.getElementById('resReorder').innerHTML = `Restock at least <strong>${reorder} pieces</strong> to satisfy projected demand.`);
      document.getElementById('kpiPredicted') && (document.getElementById('kpiPredicted').textContent = predicted);
      document.getElementById('kpiReorder') && (document.getElementById('kpiReorder').textContent = reorder);
      document.getElementById('kpiMaterial') && (document.getElementById('kpiMaterial').textContent = material);
      document.getElementById('resConf') && (document.getElementById('resConf').textContent = conf);

      showToast('Forecast generated by MLR model', 'success', 'bi-graph-up-arrow');
      // refresh forecast chart if present
      if (typeof window.updateForecastChart === 'function') window.updateForecastChart(predicted);
    });
  }

  /* ---------------- Print (invoice / report) ---------------- */
  document.querySelectorAll('[data-print]').forEach(btn => {
    btn.addEventListener('click', () => window.print());
  });

  /* ---------------- Export buttons (demo) ---------------- */
  document.querySelectorAll('[data-export]').forEach(btn => {
    btn.addEventListener('click', () => {
      showToast(`Generating ${btn.getAttribute('data-export')} file… (prototype)`, 'primary', 'bi-download');
    });
  });

  /* ---------------- Settings theme toggle (demo) ---------------- */
  document.querySelectorAll('[data-theme-swatch]').forEach(sw => {
    sw.addEventListener('click', () => {
      document.querySelectorAll('[data-theme-swatch]').forEach(s => s.classList.remove('active'));
      sw.classList.add('active');
      showToast('Theme preference saved (prototype)', 'success');
    });
  });

});
