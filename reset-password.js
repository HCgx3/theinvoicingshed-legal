// Lets someone who tapped the "Reset password" email link choose a new
// password for their Invoicing Shed account.
//
// Supabase puts a short-lived login after the # in this page's address. It is
// never sent to the web server. The page uses it once to save the new
// password, then signs the account out everywhere.
(function () {
  // Both values are public: they are also built into the app.
  var SUPABASE_URL = 'https://uxqhuezxbhgpftlcjocg.supabase.co';
  var PUBLIC_KEY = 'sb_publishable_hPZRsn5gPmYYOd1cCulFHA_cL_N5YQm';

  var params = new URLSearchParams(location.hash.slice(1));
  var token = params.get('access_token');
  var isReset = params.get('type') === 'recovery';
  // Remove the login from the address so it is not kept in the browser history.
  if (location.hash) history.replaceState(null, '', location.pathname);

  function show(id) {
    ['form', 'done', 'expired'].forEach(function (name) {
      document.getElementById(name).hidden = name !== id;
    });
  }

  if (!token || !isReset || params.get('error')) {
    show('expired');
    return;
  }
  show('form');

  var form = document.getElementById('form');
  var problem = document.getElementById('problem');
  var save = document.getElementById('save');

  function say(text) {
    problem.textContent = text;
    problem.hidden = !text;
  }

  function call(method, path, body) {
    return fetch(SUPABASE_URL + '/auth/v1/' + path, {
      method: method,
      headers: { apikey: PUBLIC_KEY, Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    });
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var password = document.getElementById('password').value;
    if (password.length < 8) return say('Use at least 8 characters.');
    if (password !== document.getElementById('again').value) return say('The two passwords are not the same.');
    say('');
    save.disabled = true;
    call('PUT', 'user', { password: password })
      .then(function (res) {
        if (res.ok) {
          // Sign out every device, in case someone else knew the old password.
          return call('POST', 'logout?scope=global').catch(function () {}).then(function () {
            token = null;
            show('done');
          });
        }
        return res.json().catch(function () { return {}; }).then(function (body) {
          var code = body.error_code || '';
          if (res.status === 401 || res.status === 403) return show('expired');
          if (code === 'same_password') return say('Your new password must be different from your old one.');
          if (code === 'weak_password') return say(body.msg || 'That password is too easy to guess. Try a longer one.');
          say('Something went wrong (' + res.status + '). Please try again.');
        });
      })
      .catch(function () {
        say('Could not connect. Check your internet connection and try again.');
      })
      .then(function () {
        save.disabled = false;
      });
  });
})();
