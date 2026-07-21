/* ─── CONTACT FORM → SUPABASE ───
   Replaces the old fake-submit block in index.js.
   Requires supabase-client.js loaded first.
*/
(function () {
  const form = document.getElementById('contact-form');
  if (!form || !window.supabaseClient) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const track = document.getElementById('track').value;
    const message = document.getElementById('message').value;

    btn.textContent = 'Sending…';
    btn.disabled = true;

    const { error } = await supabaseClient.from('contact_messages').insert([
      { name, email, track, message }
    ]);

    if (error) {
      btn.textContent = 'Error — try again';
      btn.style.opacity = '.8';
      console.error(error);
    } else {
      btn.textContent = 'Sent ✓';
      btn.style.opacity = '.8';
      form.reset();
    }

    setTimeout(() => {
      btn.textContent = original;
      btn.style.opacity = '1';
      btn.disabled = false;
    }, 2400);
  });
})();