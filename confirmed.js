// Supabase adds sign-in details after the # in this page's address.
// Remove them straight away so they are not kept in the browser history.
(function () {
  var failed = /error/.test(location.hash);
  if (location.hash) history.replaceState(null, '', location.pathname);
  if (failed) {
    document.getElementById('ok').hidden = true;
    document.getElementById('failed').hidden = false;
  }
})();
