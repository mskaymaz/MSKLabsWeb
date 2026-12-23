// Ramazan Ajandası — Hesap Formları (Kayıt, Giriş, Kurtarma, Çıkış, Dışa Aktarma, Hesap Silme)
(function () {
  var SEASON = '2027-1448';

  function showStatus(msg) {
    var el = document.getElementById('rmzAuthStatus');
    if (!el) return;
    el.hidden = !msg;
    el.textContent = msg || '';
  }

  function showRecovery(code) {
    var box = document.getElementById('rmzRecoveryBox');
    var val = document.getElementById('rmzRecoveryValue');
    if (!box || !val) return;
    val.textContent = code;
    box.hidden = false;
  }

  function setSignedInUI(signedIn) {
    var sBox = document.getElementById('rmzSignedInBox');
    var gForms = document.getElementById('rmzGuestForms');
    if (sBox) sBox.hidden = !signedIn;
    if (gForms) gForms.hidden = signedIn;
  }

  async function apiJson(path, options) {
    var res = await fetch(path, Object.assign({
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
    }, options || {}));
    var data = await res.json().catch(function () { return {}; });
    return { ok: res.ok, status: res.status, data: data };
  }

  async function checkSession() {
    var r = await apiJson('/api/agenda?season=' + encodeURIComponent(SEASON), { method: 'GET' });
    setSignedInUI(r.ok);
    return r;
  }

  function switchAuthView(view) {
    var l = document.getElementById('rmzLoginForm');
    var r = document.getElementById('rmzRegisterForm');
    var c = document.getElementById('rmzRecoverForm');
    if (l) l.hidden = view !== 'login';
    if (r) r.hidden = view !== 'register';
    if (c) c.hidden = view !== 'recover';
    showStatus('');
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-auth-view]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        switchAuthView(btn.getAttribute('data-auth-view'));
      });
    });
    checkSession();
    window.addEventListener('pageshow', checkSession);

    var loginForm = document.getElementById('rmzLoginForm');
    if (loginForm) {
      loginForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        showStatus('');
        var r = await apiJson('/api/login', {
          method: 'POST',
          body: JSON.stringify({
            username: document.getElementById('loginUser').value,
            password: document.getElementById('loginPass').value,
          }),
        });
        if (!r.ok) return showStatus(r.data.error || 'Giriş başarısız.');
        document.getElementById('loginPass').value = '';
        setSignedInUI(true);
        showStatus('Oturum açıldı. Ajandaya geçebilirsiniz.');
      });
    }

    var regForm = document.getElementById('rmzRegisterForm');
    if (regForm) {
      regForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        showStatus('');
        var r = await apiJson('/api/register', {
          method: 'POST',
          body: JSON.stringify({
            username: document.getElementById('regUser').value,
            password: document.getElementById('regPass').value,
          }),
        });
        if (!r.ok) return showStatus(r.data.error || 'Kayıt başarısız.');
        document.getElementById('regPass').value = '';
        setSignedInUI(true);
        if (r.data.recovery_code) showRecovery(r.data.recovery_code);
        showStatus('Hesap oluşturuldu. Kurtarma kodunuzu mutlaka saklayın.');
      });
    }

    var recForm = document.getElementById('rmzRecoverForm');
    if (recForm) {
      recForm.addEventListener('submit', async function (e) {
        e.preventDefault();
        showStatus('');
        var r = await apiJson('/api/recover', {
          method: 'POST',
          body: JSON.stringify({
            username: document.getElementById('recUser').value,
            recovery_code: document.getElementById('recCode').value,
            new_password: document.getElementById('recPass').value,
          }),
        });
        if (!r.ok) return showStatus(r.data.error || 'Kurtarma başarısız.');
        document.getElementById('recPass').value = '';
        document.getElementById('recCode').value = '';
        setSignedInUI(true);
        if (r.data.recovery_code) showRecovery(r.data.recovery_code);
        showStatus('Şifre yenilendi ve eski oturumlar iptal edildi.');
      });
    }

    var copyBtn = document.getElementById('rmzCopyRecovery');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var code = document.getElementById('rmzRecoveryValue').textContent;
        if (navigator.clipboard && code) navigator.clipboard.writeText(code).then(function () { showStatus('Kurtarma kodu kopyalandı.'); });
      });
    }

    var dlBtn = document.getElementById('rmzDownloadRecovery');
    if (dlBtn) {
      dlBtn.addEventListener('click', function () {
        var code = document.getElementById('rmzRecoveryValue').textContent;
        if (!code) return;
        var blob = new Blob(['Ramazan Ajandası 2027 — Kurtarma Kodu\n\n' + code + '\n'], { type: 'text/plain;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ramazan-ajandasi-kurtarma-kodu.txt';
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    var logoutBtn = document.getElementById('rmzLogoutBtn');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', async function () {
        await apiJson('/api/logout', { method: 'POST' });
        try { sessionStorage.removeItem('rmz_guest_mem_2027'); } catch (_e) {}
        setSignedInUI(false);
        showStatus('Çıkış yapıldı. Kişisel alanlar temizlendi.');
      });
    }

    var exportBtn = document.getElementById('rmzExportBtn');
    if (exportBtn) {
      exportBtn.addEventListener('click', async function () {
        var r = await apiJson('/api/agenda?season=' + encodeURIComponent(SEASON), { method: 'GET' });
        if (!r.ok) return showStatus('Veri indirilemedi.');
        var blob = new Blob([JSON.stringify(r.data, null, 2)], { type: 'application/json;charset=utf-8' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ramazan-ajandasi-' + SEASON + '.json';
        a.click();
        URL.revokeObjectURL(a.href);
      });
    }

    var delBtn = document.getElementById('rmzDeleteAccountBtn');
    if (delBtn) {
      delBtn.addEventListener('click', async function () {
        if (!window.confirm('Hesabınız ve tüm kayıtlarınız kalıcı olarak silinecektir. Onaylıyor musunuz?')) return;
        var r = await apiJson('/api/account', { method: 'DELETE' });
        if (!r.ok) return showStatus(r.data.error || 'Hesap silinemedi.');
        setSignedInUI(false);
        showStatus('Hesap ve kayıtlar silindi.');
      });
    }
  });
})();
