/* 쩝쩝박사케이크 방문 기록 + 고객 동선 기록
   개인정보 없이 익명 방문자 번호, 유입 경로, 화면 이동만 기록합니다.
   - 첫 방문 1건: path '/'  (admin.html의 오늘/전체 방문자, 유입 경로 통계용)
   - 하단 탭: /tab/주문서쓰기, /tab/사진넣어보기, /tab/궁금한점, /tab/메뉴와가격, /tab/디자인모아보기, /tab/쩌쩌비네
   - 주문서 단계: /step/1 ~ /step/6
   - 전환 버튼: /action/주문서복사, /action/주문서카톡보내기, /action/카톡문의, /action/네이버톡톡,
                /action/사진미리보기업로드, /action/기관출강
   방문자 수(visitor_stats)는 vid를 세므로, 같은 vid로 여러 줄을 보내도 방문자 수는 늘지 않습니다. */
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

  /* 들어온 경로는 한 번만 정하고, 페이지 안에서 움직여도 그대로 씁니다 */
  var SOURCE = null;
  function sourceOf() {
    if (SOURCE !== null) return SOURCE;
    var q, utm = '';
    try { q = new URLSearchParams(location.search); } catch (e) { q = null; }
    if (q) utm = q.get('utm_source') || q.get('utm_medium') || '';
    var s = fromUtm(utm);
    if (s) return (SOURCE = s);
    var ref = document.referrer || '';
    if (ref && ref.indexOf(location.origin) === 0) return (SOURCE = '직접');   /* 같은 사이트 안 이동 */
    var h = hostOf(ref);
    if (h) return (SOURCE = fromHost(h) || '기타');
    return (SOURCE = '직접');
  }

  function post(path) {
    var body = {
      source: sourceOf(),
      path: String(path || '/').slice(0, 200),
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

  /* 첫 방문 기록 (오늘/전체 방문자와 유입 경로, 페이지뷰) */
  function send() {
    post(String(location.pathname || '/').slice(0, 200));
  }

  /* ---------------- 고객 동선 기록 ---------------- */
  /* 1초 안에 같은 곳을 여러 번 누른 것은 한 번만 셉니다 */
  var lastPath = '';
  var lastAt = 0;
  function track(path) {
    if (!path) return;
    var now = Date.now();
    if (path === lastPath && now - lastAt < 1000) return;
    lastPath = path;
    lastAt = now;
    post(path);
  }

  function closest(el, sel) {
    if (!el || el.nodeType !== 1) return null;
    if (el.closest) return el.closest(sel);
    while (el && el.nodeType === 1) {
      if (el.matches && el.matches(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }

  /* 하단 탭의 data-tab 값과 화면에 보이는 이름을 짝지었습니다 (index.html 기준) */
  var TAB_NAME = {
    order: '주문서쓰기',
    design: '사진넣어보기',
    faq: '궁금한점',
    menu: '메뉴와가격',
    gallery: '디자인모아보기',
    play: '쩌쩌비네'          /* toon.js가 하단 탭에 하나 더 붙이는 탭 */
  };

  /* 클릭 위임: 탭, 복사, 카톡, 출강 */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || t.nodeType !== 1) return;
    var el;

    /* 하단 탭 */
    el = closest(t, '.tabbar .tab[data-tab]');
    if (el) {
      if (el.getAttribute('aria-selected') === 'true') return;   /* 이미 보고 있는 탭은 이동이 아니에요 */
      var key = el.getAttribute('data-tab');
      track(TAB_NAME[key] ? '/tab/' + TAB_NAME[key] : '');
      return;
    }

    /* 6단계: 주문서 글자 복사 */
    if (closest(t, '#wCopyStep')) { track('/action/주문서복사'); return; }

    /* 6단계: 카톡 열어서 보내기 */
    if (closest(t, '#wOpenKakao')) { track('/action/주문서카톡보내기'); return; }

    /* 카카오톡 채널 문의 (떠 있는 채팅 버튼, 각 안내의 카톡 버튼 포함) */
    if (closest(t, 'a[href*="pf.kakao.com"], .chat-mini, .btn-kakao, #photoGuideKakao, #saveKakao')) {
      track('/action/카톡문의');
      return;
    }

    /* 네이버 톡톡 문의 */
    if (closest(t, 'a[href*="talk.naver.com"]')) { track('/action/네이버톡톡'); return; }

    /* 어린이집, 기관 출강 */
    if (closest(t, '[data-pick="out"], [data-sheetkind="out"]')) { track('/action/기관출강'); return; }
  }, true);

  /* 사진 올리기: 사진을 실제로 고른 순간에만 셉니다 */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (!t || t.tagName !== 'INPUT' || t.type !== 'file') return;
    if (!t.files || !t.files[0]) return;
    track('/action/사진미리보기업로드');
  }, true);

  /* ---------------- 화면 이동 감지 ---------------- */
  function stepNow() {
    var num = document.getElementById('wNum');
    var m = num ? String(num.textContent || '').match(/(\d+)\s*\/\s*(\d+)/) : null;
    return m ? Number(m[1]) : 0;
  }

  function watch() {
    var body = document.body;
    var num = document.getElementById('wNum');
    if (!body || !num || !window.MutationObserver) return;

    var step = stepNow();                                            /* 지금 화면의 단계, 보통 1 */
    var tab = body.getAttribute('data-tab') || 'order';              /* 첫 화면의 기본 탭은 주문서예요 */
    var landing = body.classList.contains('home-landing');

    /* 주문서 단계: 단계 표시(1 / 6)가 바뀌면 그 단계로 이동한 것으로 봅니다.
       다음·이전 버튼은 물론 폰 뒤로 가기와 이어 쓰기까지 함께 잡힙니다. */
    new MutationObserver(function () {
      var n = stepNow();
      if (!n || n === step) return;
      step = n;
      track('/step/' + n);
    }).observe(num, { childList: true, characterData: true, subtree: true });

    /* 탭과 첫 화면: 하단 탭 말고 첫 화면의 바로가기(디자인 구경하기, 궁금한 점 등)로도 화면이 바뀝니다 */
    new MutationObserver(function () {
      var t = body.getAttribute('data-tab') || '';
      if (t && t !== tab) {
        tab = t;
        track(TAB_NAME[t] ? '/tab/' + TAB_NAME[t] : '');
      }
      var isLanding = body.classList.contains('home-landing');
      if (isLanding === landing) return;
      landing = isLanding;
      if (isLanding) return;
      /* 첫 화면을 떠나 주문서로 들어온 경우에만 1단계로 셉니다.
         사진 넣어보기·궁금한 점 바로가기는 위 탭 기록으로 남아요. */
      setTimeout(function () {
        if (document.body.classList.contains('home-landing')) return;
        if (document.body.getAttribute('data-tab') !== 'order') return;
        var n = stepNow();
        if (n) track('/step/' + n);
      }, 120);
    }).observe(body, { attributes: true, attributeFilter: ['data-tab', 'class'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(send, 400);
      watch();
    });
  } else {
    setTimeout(send, 400);
    watch();
  }
})();
