// Sends the "Join the list" form to the sign-ups table in Supabase.
// The public key can only add rows to that table; it cannot read them.
(function () {
  // Both values are public: they are also built into the app.
  var SUPABASE_URL = 'https://uxqhuezxbhgpftlcjocg.supabase.co';
  var PUBLIC_KEY = 'sb_publishable_hPZRsn5gPmYYOd1cCulFHA_cL_N5YQm';

  var form = document.getElementById('join');
  var problem = document.getElementById('problem');
  var send = document.getElementById('send');
  var beta = document.getElementById('wants_beta');
  var betaRow = document.getElementById('beta-row');
  var betaMore = document.getElementById('beta-more');

  // Which post or channel sent them, e.g. /join?src=ig. Kept short and plain.
  var src = (new URLSearchParams(location.search).get('src') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

  function value(id) { return document.getElementById(id).value.trim(); }
  function phone() {
    var picked = form.querySelector('input[name="phone"]:checked');
    return picked ? picked.value : '';
  }
  function updateBeta() {
    var android = phone() === 'android';
    betaRow.hidden = android;
    if (android) beta.checked = false;
    betaMore.hidden = !beta.checked;
  }
  function fail(text) {
    problem.textContent = text;
    problem.hidden = false;
    send.disabled = false;
  }
  function done(isTester) {
    form.hidden = true;
    document.getElementById('done-text').textContent = isTester
      ? "Thanks! We'll email your install link when the beta opens."
      : "Thanks! We'll email you when the app is out.";
    document.getElementById('done').hidden = false;
  }

  form.addEventListener('change', updateBeta);
  updateBeta();

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    problem.hidden = true;
    var email = value('email');
    if (!value('name')) return fail('Please add your name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Please check your email address.');
    if (!phone()) return fail('Please choose iPhone or Android.');
    if (!document.getElementById('consent').checked) return fail('Please tick the box so we can email you.');

    var isTester = beta.checked;
    var row = {
      name: value('name'),
      email: email,
      business: value('business') || null,
      trade: value('trade') || null,
      phone: phone(),
      wants_beta: isTester,
      invoicing_now: isTester ? value('invoicing_now') || null : null,
      invoices_per_month: isTester ? value('invoices_per_month') || null : null,
      source: src || null,
      consent: true
    };
    send.disabled = true;
    fetch(SUPABASE_URL + '/rest/v1/signups', {
      method: 'POST',
      headers: { apikey: PUBLIC_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify(row)
    }).then(function (res) {
      // 409 means this email is already on the list, which is fine.
      if (res.ok || res.status === 409) return done(isTester);
      fail('Sorry, that did not go through. Please try again, or email theinvoicingshed@gmail.com.');
    }).catch(function () {
      fail('No connection. Please check your signal and try again.');
    });
  });
})();
