/* ─── CONTACT FORM → SUPABASE ───
   Saves to the existing contact_messages table (name, email, track, message).
   The extra fields (phone, business, budget, preferred contact) are added to the
   top of the message text, so no database change is needed.
   Requires supabase-client.js loaded first.
*/
(function () {
  const form = document.getElementById('contact-form');
  if (!form || !window.supabaseClient) return;

  const val = id => (document.getElementById(id) ? document.getElementById(id).value.trim() : '');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const label = btn.querySelector('.btn-label');
    const original = label ? label.textContent : btn.textContent;
    const setLabel = t => { if (label) label.textContent = t; else btn.textContent = t; };

    const name = val('name');
    const email = val('email');
    const track = val('track');

    const details = [
      val('business') && 'Business: ' + val('business'),
      val('phone') && 'Phone: ' + val('phone'),
      val('budget') && 'Budget: ' + val('budget'),
      val('prefer') && 'Preferred contact: ' + val('prefer')
    ].filter(Boolean).join('\n');
    const message = (details ? details + '\n\n' : '') + val('message');

    setLabel('Sending...');
    btn.disabled = true;

    const { error } = await supabaseClient.from('contact_messages').insert([
      { name, email, track, message }
    ]);

    if (error) {
      setLabel('Error, try again');
      btn.style.opacity = '.8';
      console.error(error);
    } else {
      setLabel('Sent');
      btn.style.opacity = '.8';
      form.reset();
    }

    setTimeout(() => {
      setLabel(original);
      btn.style.opacity = '1';
      btn.disabled = false;
    }, 2400);
  });
})();