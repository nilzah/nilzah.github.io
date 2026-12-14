/* poll votes, counted in Niloofar's Supabase project (free tier).
   The key below is the public "publishable" key: it can only call the two
   functions poll_get and poll_vote, never read or change the table directly. */
(function () {
  var URL = "https://ihdnhqwwbhwatriyhlid.supabase.co";
  var KEY = "sb_publishable_cXJW7RGM8Kp4Y1NjQSrJsQ_pDSSmbiM";
  if (!URL || !KEY) return;
  function rpc(fn, body) {
    var h = { "apikey": KEY, "Content-Type": "application/json" };
    if (KEY.indexOf("eyJ") === 0) h.Authorization = "Bearer " + KEY;
    return fetch(URL + "/rest/v1/rpc/" + fn, { method: "POST", headers: h, body: JSON.stringify(body) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (a) { return Array.isArray(a) ? a.map(Number) : null; })
      .catch(function () { return null; });
  }
  window.NZ_POLLS = {
    get: function (k, n) { return rpc("poll_get", { p_k: k, p_n: n }); },
    vote: function (k, j, n) { return rpc("poll_vote", { p_k: k, p_j: j, p_n: n }); }
  };
})();
