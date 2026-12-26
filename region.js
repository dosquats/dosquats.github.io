// 「この国でも使いたい」+1 ボタン。送るのは国のコードだけ（名前・メールなどは送らない）。
// 下のキーはアプリにも入っている公開用のもの。できるのは region_vote に1票入れることなど、だれでもしてよい操作だけ
(function () {
  var COUNTRIES = 'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PL PT RO SK SI ES SE GB NO IS LI';
  var URL_ = 'https://wrpoohifyvdjkosslohq.supabase.co/rest/v1/rpc/region_vote', KEY = 'sb_publishable_lOIURqDCpqJqtsqg_kiwQA_iQB7YuEy';
  var ja = document.documentElement.lang === 'ja';
  var form = document.getElementById('region-form'), sel = document.getElementById('region-country'), msg = document.getElementById('region-msg');
  if (!form || !window.fetch) return;
  var names = null;
  try { names = new Intl.DisplayNames([ja ? 'ja' : 'en'], { type: 'region' }); } catch (e) {}
  COUNTRIES.split(' ').map(function (c) { return [c, names ? names.of(c) : c]; })
    .sort(function (a, b) { return a[1].localeCompare(b[1], ja ? 'ja' : 'en'); })
    .forEach(function (c) { sel.add(new Option(c[1], c[0])); });
  var btn = form.querySelector('button');
  function done() {
    sel.disabled = btn.disabled = true;
    msg.textContent = ja ? 'ありがとうございます！次にどの国で出すかの参考にします。' : "Thanks! We'll use this to decide where to launch next.";
  }
  form.hidden = false;
  var saved = null;
  try { saved = localStorage.getItem('region-vote'); } catch (e) {}
  if (saved && COUNTRIES.indexOf(saved) >= 0) { sel.value = saved; done(); return; }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!sel.value) { msg.textContent = ja ? '先に国を選んでください。' : 'Please choose your country first.'; sel.focus(); return; }
    btn.disabled = true; msg.textContent = '';
    fetch(URL_, { method: 'POST', headers: { apikey: KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_country: sel.value }) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); })
      .then(function (ok) {
        if (ok !== true) return Promise.reject('limit');
        try { localStorage.setItem('region-vote', sel.value); } catch (e2) {}
        done();
      })
      .catch(function () {
        btn.disabled = false;
        msg.textContent = ja ? '送れませんでした。時間をおいて、もう一度お試しください。' : "That didn't go through. Please try again later.";
      });
  });
})();
