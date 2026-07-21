/* ─── AUTH MODAL (popup, works on every page) ───
   Requires supabase-client.js to be loaded BEFORE this file.
*/
(function () {
  if (!window.supabaseClient) return;

  // ---- Inject modal HTML ----
  const modalHTML = `
    <div id="auth-overlay" class="auth-overlay">
      <div class="auth-modal">
        <button id="auth-close" class="auth-close" aria-label="Close">&times;</button>
        <div class="auth-tabs">
          <button class="auth-tab active" data-tab="login">Log in</button>
          <button class="auth-tab" data-tab="signup">Sign up</button>
        </div>

        <form id="auth-form-login" class="auth-form active">
          <label>Email<input type="email" id="login-email" required placeholder="you@company.com"></label>
          <label>Password<input type="password" id="login-password" required placeholder="••••••••"></label>
          <button type="submit" class="btn btn-primary auth-submit">Log in</button>
          <p class="auth-error" id="login-error"></p>
        </form>

        <form id="auth-form-signup" class="auth-form">
          <label>Name<input type="text" id="signup-name" required placeholder="Your name"></label>
          <label>Email<input type="email" id="signup-email" required placeholder="you@company.com"></label>
          <label>Password<input type="password" id="signup-password" required placeholder="At least 6 characters"></label>
          <button type="submit" class="btn btn-primary auth-submit">Create account</button>
          <p class="auth-error" id="signup-error"></p>
        </form>

        <div class="auth-divider"><span>or continue with</span></div>

        <div class="auth-oauth">
          <button id="auth-google" class="btn auth-oauth-btn">Google</button>
        </div>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML('beforeend', modalHTML);

  const overlay = document.getElementById('auth-overlay');
  const closeBtn = document.getElementById('auth-close');

  function openModal() { overlay.classList.add('open'); }
  function closeModal() { overlay.classList.remove('open'); }

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });

  // Expose globally so any "Login" nav link/button can trigger it
  window.openAuthModal = openModal;

  // ---- Tab switching ----
  document.querySelectorAll('.auth-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(`auth-form-${tab.dataset.tab}`).classList.add('active');
    });
  });

  // ---- Email/password login ----
  document.getElementById('auth-form-login').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('login-error');
    errEl.textContent = '';
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) { errEl.textContent = error.message; return; }
    closeModal();
    updateAuthUI();
  });

  // ---- Email/password signup ----
  document.getElementById('auth-form-signup').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('signup-error');
    errEl.textContent = '';
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const { error } = await supabaseClient.auth.signUp({
      email, password,
      options: { data: { full_name: name } }
    });
    if (error) { errEl.textContent = error.message; return; }
    errEl.style.color = 'var(--teal-l)';
    errEl.textContent = 'Check your email to confirm your account.';
  });

  // ---- OAuth ----
  document.getElementById('auth-google').addEventListener('click', () => {
    supabaseClient.auth.signInWithOAuth({ provider: 'google' });
  });
  
  // ---- Session state → update nav ----
  async function updateAuthUI() {
    const { data: { session } } = await supabaseClient.auth.getSession();
    const navSlot = document.getElementById('nav-auth-slot');
    if (!navSlot) return;

    if (session) {
      const user = session.user;
      const label = user.user_metadata?.full_name || user.email;
      navSlot.innerHTML = `<span class="nav-user">${label}</span> <a href="#" id="nav-logout">Log out</a>`;
      document.getElementById('nav-logout').addEventListener('click', async (e) => {
        e.preventDefault();
        await supabaseClient.auth.signOut();
        updateAuthUI();
      });
    } else {
      navSlot.innerHTML = `<a href="#" id="nav-login-trigger">Log in</a>`;
      document.getElementById('nav-login-trigger').addEventListener('click', (e) => {
        e.preventDefault();
        openModal();
      });
    }
  }

  supabaseClient.auth.onAuthStateChange(() => updateAuthUI());
  updateAuthUI();
})();