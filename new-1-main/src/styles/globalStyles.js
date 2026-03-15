const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #05070f; color: #fff; min-height: 100vh; }
  .auth-root { min-height: 100vh; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; padding: 32px 16px; }
  .auth-grid-bg { position: fixed; inset: 0; background-image: linear-gradient(rgba(0,210,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,210,255,0.04) 1px, transparent 1px); background-size: 40px 40px; pointer-events: none; z-index: 0; }
  .auth-card { position: relative; z-index: 1; width: 100%; max-width: 480px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 20px; padding: 44px 40px; backdrop-filter: blur(12px); }
  .auth-logo { font-family: 'Bebas Neue', sans-serif; font-size: 11px; letter-spacing: 0.35em; color: rgba(0,210,255,0.6); margin-bottom: 24px; }
  .auth-title { font-family: 'Bebas Neue', sans-serif; font-size: 42px; letter-spacing: 0.06em; line-height: 1; margin-bottom: 8px; background: linear-gradient(135deg, #fff 60%, rgba(255,255,255,0.4)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
  .auth-subtitle { font-size: 13px; color: rgba(255,255,255,0.4); font-weight: 300; margin-bottom: 28px; line-height: 1.6; }
  .badge { display: inline-flex; align-items: center; gap: 6px; font-size: 11px; font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.15em; color: rgba(0,210,255,0.7); border: 1px solid rgba(0,210,255,0.2); border-radius: 30px; padding: 4px 12px; margin-bottom: 28px; }
  .role-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-bottom: 8px; }
  .role-btn { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 20px 18px; background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.08); border-radius: 14px; cursor: pointer; transition: all 0.2s; text-align: left; }
  .role-btn:hover { background: rgba(255,255,255,0.06); border-color: rgba(255,255,255,0.15); transform: translateY(-2px); }
  .user-btn:hover  { border-color: rgba(0,210,255,0.35); }
  .admin-btn:hover { border-color: rgba(255,80,120,0.35); }
  .role-icon  { font-size: 26px; }
  .role-label { font-family: 'Bebas Neue', sans-serif; font-size: 17px; letter-spacing: 0.1em; color: #fff; }
  .role-desc  { font-size: 11px; color: rgba(255,255,255,0.35); font-weight: 300; line-height: 1.5; }
  .tab-row { display: flex; gap: 8px; margin-bottom: 24px; background: rgba(255,255,255,0.03); border-radius: 10px; padding: 4px; border: 1px solid rgba(255,255,255,0.06); }
  .tab-btn { flex: 1; padding: 9px; border: none; background: transparent; color: rgba(255,255,255,0.4); font-family: 'Bebas Neue', sans-serif; font-size: 13px; letter-spacing: 0.15em; border-radius: 7px; cursor: pointer; transition: all 0.2s; }
  .tab-btn.active { background: rgba(0,210,255,0.12); color: #00d2ff; border: 1px solid rgba(0,210,255,0.2); }
  .field-row   { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .field-group { margin-bottom: 14px; }
  .field-label { display: block; font-size: 11px; letter-spacing: 0.12em; color: rgba(255,255,255,0.35); text-transform: uppercase; margin-bottom: 7px; font-family: 'Bebas Neue', sans-serif; }
  .field-input { width: 100%; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 11px 14px; color: #fff; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 300; transition: border-color 0.2s; outline: none; }
  .field-input:focus { border-color: rgba(0,210,255,0.4); }
  .field-input::placeholder { color: rgba(255,255,255,0.2); }
  .submit-btn { width: 100%; margin-top: 8px; padding: 14px; border: none; border-radius: 12px; font-family: 'Bebas Neue', sans-serif; font-size: 15px; letter-spacing: 0.2em; cursor: pointer; transition: all 0.2s; }
  .user-submit  { background: linear-gradient(135deg, #00d2ff, #0094d4); color: #000; }
  .user-submit:hover  { opacity: 0.88; transform: translateY(-1px); }
  .admin-submit { background: linear-gradient(135deg, #ff5078, #c0003c); color: #fff; }
  .admin-submit:hover { opacity: 0.88; transform: translateY(-1px); }
  .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
  .error-msg   { background: rgba(255,80,120,0.1); border: 1px solid rgba(255,80,120,0.25); border-radius: 10px; padding: 10px 14px; font-size: 12px; color: #ff5078; margin-bottom: 16px; }
  .success-msg { background: rgba(0,210,255,0.08); border: 1px solid rgba(0,210,255,0.2); border-radius: 10px; padding: 10px 14px; font-size: 12px; color: #00d2ff; margin-bottom: 16px; }
  .back-link { display: inline-block; margin-top: 20px; font-size: 12px; color: rgba(255,255,255,0.3); cursor: pointer; transition: color 0.2s; letter-spacing: 0.05em; text-decoration: none; }
  .back-link:hover { color: rgba(255,255,255,0.7); }
  .admin-mode .auth-card { border-color: rgba(255,80,120,0.15); }
  hr.divider { border: none; height: 1px; background: rgba(255,255,255,0.06); margin: 0 0 28px; }
  .section-label { font-family: 'Bebas Neue', sans-serif; font-size: 13px; letter-spacing: 0.3em; color: rgba(255,255,255,0.2); text-align: center; margin-bottom: 16px; }
  .hint-box { background: rgba(0,210,255,0.04); border: 1px solid rgba(0,210,255,0.1); border-radius: 10px; padding: 12px 16px; font-size: 11px; color: rgba(255,255,255,0.35); line-height: 1.8; margin-bottom: 20px; font-weight: 300; }
  .hint-box strong { color: rgba(0,210,255,0.7); font-weight: 500; }

  /* ── Users page ── */
  .users-page-root { min-height: 100vh; position: relative; padding: 48px 32px; }
  .user-card { background: rgba(0,210,255,0.05); border: 1px solid rgba(0,210,255,0.15); border-radius: 14px; padding: 20px 22px; min-width: 200px; flex: 1; transition: all 0.2s; }
  .user-card:hover { border-color: rgba(0,210,255,0.4); transform: translateY(-3px); }
  .admin-card { background: rgba(255,80,120,0.05); border: 1px solid rgba(255,80,120,0.2); border-radius: 14px; padding: 20px 22px; min-width: 200px; flex: 1; transition: all 0.2s; }
  .admin-card:hover { border-color: rgba(255,80,120,0.45); transform: translateY(-3px); }
  .card-name  { font-family: 'Bebas Neue', sans-serif; font-size: 18px; letter-spacing: 0.08em; color: #fff; margin-bottom: 10px; }
  .card-line  { font-size: 12px; color: rgba(255,255,255,0.4); font-weight: 300; margin-bottom: 5px; }
  .card-badge { font-size: 11px; font-family: 'Bebas Neue', sans-serif; letter-spacing: 0.15em; color: #ff5078; margin-top: 8px; }
  .nav-to-users-btn { display: inline-flex; align-items: center; gap: 8px; padding: 11px 20px; border-radius: 10px; cursor: pointer; font-family: 'Bebas Neue', sans-serif; font-size: 13px; letter-spacing: 0.15em; border: 1px solid rgba(0,210,255,0.25); background: rgba(0,210,255,0.08); color: #00d2ff; transition: all 0.2s; }
  .nav-to-users-btn:hover { background: rgba(0,210,255,0.15); border-color: rgba(0,210,255,0.5); transform: translateY(-1px); }

  /* ── Search bar ── */
  .search-bar-row { display: flex; gap: 12px; margin-bottom: 28px; }
  .search-input { flex: 1; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 11px 16px; color: #fff; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 300; outline: none; transition: border-color 0.2s; }
  .search-input:focus { border-color: rgba(0,210,255,0.4); }
  .search-input::placeholder { color: rgba(255,255,255,0.2); }
  .role-select { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; padding: 11px 14px; color: #fff; font-size: 13px; font-family: 'DM Sans', sans-serif; font-weight: 300; outline: none; cursor: pointer; transition: border-color 0.2s; min-width: 140px; }
  .role-select:focus { border-color: rgba(0,210,255,0.4); }
  .role-select option { background: #0d1117; color: #fff; }
`;

export default globalStyles;
