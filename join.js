// Sends the "Join the list" form to the sign-ups table in Supabase.
// The public key can only add rows to that table; it cannot read them.
(function () {
  // Both values are public: they are also built into the app.
  var SUPABASE_URL = 'https://uxqhuezxbhgpftlcjocg.supabase.co';
  var PUBLIC_KEY = 'sb_publishable_hPZRsn5gPmYYOd1cCulFHA_cL_N5YQm';

  var form = document.getElementById('join');
  var problem = document.getElementById('problem');
  var send = document.getElementById('send');

  // Which post or channel sent them, e.g. /join?src=ig. Kept short and plain.
  var src = (new URLSearchParams(location.search).get('src') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40);

  function value(id) { return document.getElementById(id).value.trim(); }
  function phone() {
    var picked = form.querySelector('input[name="phone"]:checked');
    return picked ? picked.value : '';
  }
  function fail(text) {
    problem.textContent = text;
    problem.hidden = false;
    send.disabled = false;
  }
  function done() {
    form.hidden = true;
    document.getElementById('done').hidden = false;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    problem.hidden = true;
    var email = value('email');
    if (!value('name')) return fail('Please add your name.');
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Please check your email address.');
    if (!phone()) return fail('Please choose iPhone or Android.');
    if (!document.getElementById('consent').checked) return fail('Please tick the box so we can email you.');

    var row = {
      name: value('name'),
      email: email,
      business: value('business') || null,
      trade: value('trade') || null,
      phone: phone(),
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
      if (res.ok || res.status === 409) return done();
      fail('Sorry, that did not go through. Please try again, or email theinvoicingshed@gmail.com.');
    }).catch(function () {
      fail('No connection. Please check your signal and try again.');
    });
  });
})();
