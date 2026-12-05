/* 쩝쩝박사케이크 방문 기록 (오늘/전체 방문자, 유입 경로)
   개인정보 없이 익명 방문자 번호와 유입 경로만 기록합니다. */
(function () {
  'use strict';

  var ENDPOINT = 'https://bpwhcrmprdanfdatozqp.supabase.co/rest/v1/visits';
  var KEY = 'sb_publishable_mFuX6Hj8Yh5nI2QInXdK6w_jES-E50J';

  /* 관리자 화면과 봇, 추적 거부 설정은 세지 않습니다 */
  if (location.pathname.indexOf('admin') > -1) return;
  if (navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  if (/bot|crawl|spider|slurp|bingpreview|facebookexternalhit|kakaotalk-scrap|yeti|daumoa|headless/i.test(navigator.userAgent || '')) return;

  function visitorId() {
    try {
      var v = localStorage.getItem('jjup_vid');
      if (v && v.length >= 6) return v;
      var a = new Uint8Array(8);
      (window.crypto || window.msCrypto).getRandomValues(a);
      v = '';
      for (var i = 0; i < a.length; i++) v += (a[i] < 16 ? '0' : '') + a[i].toString(16);
      localStorage.setItem('jjup_vid', v);
      return v;
    } catch (e) {
      return 't' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    }
  }

  function hostOf(url) {
    var m = String(url || '').match(/^https?:\/\/([^\/?#]+)/i);
    return m ? m[1].toLowerCase().replace(/^www\./, '') : '';
  }

  function fromHost(host) {
    if (!host) return '';
    if (host.indexOf('kakao') > -1) return '카카오톡';
    if (host.indexOf('instagram') > -1) return '인스타그램';
    if (host.indexOf('naver') > -1) return '네이버';
    if (host.indexOf('google') > -1) return '구글';
    if (host.indexOf('daum') > -1) return '다음';
    if (host.indexOf('tistory') > -1) return '티스토리';
    if (host.indexOf('band.us') > -1) return '밴드';
    if (host.indexOf('facebook') > -1 || host.indexOf('fb.') === 0) return '페이스북';
    if (host.indexOf('youtube') > -1 || host.indexOf('youtu.be') > -1) return '유튜브';
    if (host === 'x.com' || host.indexOf('twitter') > -1 || host === 't.co') return 'X';
    if (host.indexOf('threads') > -1) return '스레드';
    if (host.indexOf('linkedin') > -1) return '링크드인';
    if (host.indexOf('blog.me') > -1 || host.indexOf('blog') === 0) return '블로그';
    if (host.indexOf('github') > -1) return '깃허브';
    return host.slice(0, 40);
  }

  function fromUtm(v) {
    v = String(v || '').toLowerCase().replace(/^@/, '');
    if (!v) return '';
    if (/^(ig|insta|instagram|인스타|인스타그램)$/.test(v)) return '인스타그램';
    if (/^(kk|kakao|kakaotalk|카톡|카카오|카카오톡)$/.test(v)) return '카카오톡';
    if (/^(nv|naver|네이버|blog)$/.test(v) && v !== 'blog') return '네이버';
    if (/^(blog|블로그)$/.test(v)) return '블로그';
    if (/^(google|gl|구글)$/.test(v)) return '구글';
    if (/^(daum|다음)$/.test(v)) return '다음';
    if (/^(band|밴드)$/.test(v)) return '밴드';
    if (/^(fb|facebook|페북|페이스북)$/.test(v)) return '페이스북';
    if (/^(yt|youtube|유튜브)$/.test(v)) return '유튜브';
    if (/^(x|tw|twitter|트위터)$/.test(v)) return 'X';
    if (/^(threads|스레드)$/.test(v)) return '스레드';
    if (/^(qr|offline|매장|오프라인)$/.test(v)) return 'QR';
    if (/^(direct|직접)$/.test(v)) return '직접';
    return String(v).slice(0, 40);
  }

  function sourceOf() {
    var q, utm = '';
    try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
    if (q) utm = q.get('utm_source') || q.get('utm_medium') || '';
    var s = fromUtm(utm);
    if (s) return s;
    var ref = document.referrer || '';
    if (ref && ref.indexOf(location.origin) === 0) return '직접';   /* 같은 사이트 안 이동 */
    var h = hostOf(ref);
    if (h) return fromHost(h) || '기타';
    return '직접';
  }

  function send() {
    var body = {
      source: sourceOf(),
      path: String(location.pathname || '/').slice(0, 200),
      ref: hostOf(document.referrer).slice(0, 120) || null,
      vid: visitorId()
    };
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        mode: 'cors',
        keepalive: true,
        cache: 'no-store',
        headers: {
          'apikey': KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(body)
      }).catch(function () {});
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(send, 400); });
  } else {
    setTimeout(send, 400);
  }
})();
