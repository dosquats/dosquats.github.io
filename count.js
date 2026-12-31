// ホームページの数を数える：送るのは「種類・ページ・来た元の名前」だけ（くわしくは privacy.html の 8-4）。
// Cookie やブラウザへの保存は使わない。追跡をことわる設定のブラウザ・ロボットは数えない。
// 下のキーは region.js と同じ公開用のもの。できるのは site_count で数を1つ足すことなど、だれでもしてよい操作だけ
(function () {
  if (location.hostname !== 'dosquatsapp.com' || window.__leaving || !window.fetch) return;
  var nav = navigator, ua = nav.userAgent;
  if (nav.webdriver || nav.globalPrivacyControl || nav.doNotTrack === '1' || /bot|crawl|spider|headless|lighthouse|preview/i.test(ua)) return;
  var path = location.pathname, q = new URLSearchParams(location.search);
  if (/^\/join/.test(path) && / Line\//i.test(ua) && !q.has('openExternalBrowser')) return; // このあと、ふつうのブラウザで開き直す
  var m = path.match(/^\/column\/([a-z0-9-]+)\//);
  var page = m ? m[1].slice(0, 40) : /^\/column/.test(path) ? 'column' : /^\/ja/.test(path) ? 'ja' : /^\/join/.test(path) ? 'join' : path === '/' || path === '/index.html' ? 'top' : 'other';

  function source() {
    var host = document.referrer.split('/')[2] || '', s = (q.get('r') || q.get('utm_source') || host).toLowerCase();
    if (/instagram|^ig$/.test(s)) return 'instagram';
    if (/tiktok/.test(s)) return 'tiktok';
    if (/youtube|youtu\.be/.test(s)) return 'youtube';
    if (/(^|\.)note\.com$|^note$/.test(s)) return 'note';
    if (/zenn/.test(s)) return 'zenn';
    if (/(^|\.)line\.me$|^line$/.test(s) || q.has('openExternalBrowser')) return 'line';
    if (/^t\.co$|twitter|(^|\.)x\.com$|^x$/.test(s)) return 'x';
    if (/facebook|^fb$/.test(s)) return 'facebook';
    if (/google|bing|yahoo|duckduckgo|ecosia/.test(s)) return 'search';
    if (host === location.hostname && !q.get('r')) return 'site';
    // 来た元がわからないときは、アプリの中のブラウザかどうかだけを見る
    if (/Instagram/i.test(ua)) return 'instagram';
    if (/TikTok|musical_ly|BytedanceWebview/i.test(ua)) return 'tiktok';
    if (/ Line\//i.test(ua)) return 'line';
    if (/FBAN|FBAV/.test(ua)) return 'facebook';
    return s ? 'other' : 'direct';
  }
  var src = source();
  function add(kind) {
    try {
      fetch('https://wrpoohifyvdjkosslohq.supabase.co/rest/v1/rpc/site_count', {
        method: 'POST', keepalive: true, referrerPolicy: 'no-referrer',
        headers: { apikey: 'sb_publishable_lOIURqDCpqJqtsqg_kiwQA_iQB7YuEy', 'Content-Type': 'application/json' },
        body: JSON.stringify({ p_kind: kind, p_page: page, p_src: src })
      }).catch(function () {});
    } catch (e) {}
  }
  if (q.has('r') && history.replaceState) history.replaceState(null, '', path + location.hash); // /→/ja/ の引きつぎ用の印を消す
  add('view');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'), h = a ? a.getAttribute('href') : '';
    if (h.indexOf('apps.apple.com/') > 0) add('ios');
    else if (/^(https|intent):\/\/(play|groups)\.google\.com\//.test(h)) add('android');
  }, true);
})();
