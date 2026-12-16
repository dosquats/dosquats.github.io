// インスタ・LINE・X などのアプリの中のブラウザで開いた Android の人向け。
// アプリの中のブラウザは Google にログインしていないので、Google グループの「参加」ボタンが出ない。
// テスターのグループとテストのページのリンクを、Chrome で開くリンク（intent://）に書き換える。
(function () {
  var ua = navigator.userAgent;
  if (!/Android/i.test(ua)) return;
  if (!/Instagram|FBAN|FBAV|FB_IAB| Line\/|TikTok|musical_ly|Twitter/i.test(ua)) return;

  var links = document.querySelectorAll('a[href^="https://groups.google.com/"], a[href^="https://play.google.com/apps/testing/"]');
  if (!links.length) return;
  for (var i = 0; i < links.length; i++) {
    var a = links[i];
    var url = a.getAttribute('href');
    a.href = 'intent://' + url.replace(/^https:\/\//, '') +
      '#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=' + encodeURIComponent(url) + ';end';
    a.removeAttribute('target');
  }

  // 案内：グループのリンクは Chrome で開く
  var note = document.createElement('p');
  note.style.cssText = 'margin:0 0 16px;padding:12px 14px;border:2px solid #FF7A1A;border-radius:12px;background:rgba(255,122,26,.12);color:inherit;font-weight:700;line-height:1.6;';
  note.innerHTML =
    '<span data-l="ja">Android の人へ：下のリンクは Chrome で開きます。Chrome でいつもの Google アカウントのまま「グループに参加」を押してください。開かないときは、右上の︙ →「Chrome で開く」を押してください。</span>' +
    '<span data-l="en">Android users: the links below open in Chrome, where you are signed in to Google and can tap "Join group". If nothing happens, tap ⋮ (top right) → "Open in Chrome".</span>';
  var box = document.getElementById('beta');
  if (!box) return;
  var list = box.querySelector('ol, ul'); // 手順の一覧のすぐ上に出す
  if (list) list.parentNode.insertBefore(note, list);
  else box.insertBefore(note, box.firstChild);
})();
