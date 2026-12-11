/* ==========================================================================
   쩝쩝박사케이크 캐릭터 안내 레이어 (수정 시안)
   ① 쩌쩌비네 탭: 자기소개 3장 + 무인 픽업 4컷 웹툰
   ② 주문서 6단계: 체리본 한마디 + 복사 버튼 두 개 옆에 붙는 안내
   ③ 주문서 1~2단계 쩌쩌비, 3~4단계 바쏘아, 5~6단계 체리본 (단계마다 바통 터치)
   ④ 화면을 돌아다니는 작은 캐릭터 (클릭은 절대 가로채지 않음)
   ⑤ 뒤로 가기 버튼
   ⑥ 탭마다 담당 캐릭터가 옆에서 건네는 안내
   ※ 캐릭터가 버튼을 가리키는 손가락과 화살표는 쓰지 않습니다.
     안내는 캐릭터와 말풍선, 그리고 버튼에 두르는 점선 링으로만 합니다.
   ========================================================================== */
(function () {
  'use strict';
  var BASE = 'assets/';
  var NAME = { jjeo: '쩌쩌비', mom: '바쏘아', cherry: '체리본' };
  var KAKAO = 'http://pf.kakao.com/_hxfYxjb/chat';

  function img(char, kind, cls) {
    return '<img src="' + BASE + char + '-' + kind + '.png" alt="' + NAME[char] + '" class="' + (cls || '') + '">';
  }

  /* ------------------------------------------------ ① 무인 픽업 4컷 웹툰 */
  var CUTS = [
    { n: 1, char: 'jjeo', kind: 'happy', d: '',
      say: '새벽에 가도 돼요? <b>응!</b> 문 앞 비번만 누르면 24시간 언제든 꺼내 갈 수 있어!' },
    { n: 2, char: 'mom', kind: 'cry', d: 'd2',
      say: '대신 너무 일찍 오면 케이크가 아직 단장 중일 수 있어요!' },
    { n: 3, char: 'cherry', kind: 'happy', d: 'd3',
      say: '냉장고에서 <b>이틀까지</b>가 제일 맛있어!' },
    { n: 4, char: 'jjeo', kind: 'happy', d: 'd2',
      say: '먹기 <b>20분 전</b>에 꺼내 두면 크림이 훨씬 부드러워져요' }
  ];

  function toonHTML() {
    var lis = CUTS.map(function (c) {
      return '<li class="jt-cut">' +
        '<span class="jt-no">' + c.n + '</span>' +
        '<div class="jt-fig ' + c.d + '">' + img(c.char, c.kind, 'jt-walk') + '</div>' +
        '<div class="jt-say">' + c.say + '</div>' +
        '</li>';
    }).join('');
    return '<section class="jt-card" aria-label="무인 픽업 방법 만화 안내">' +
      '<div class="jt-head">' +
        '<span class="jt-kicker">무인 픽업 방법</span>' +
        '<h3 class="jt-title">새벽에도 케이크를 꺼내 갈 수 있어요</h3>' +
        '<p class="jt-sub">우리 가족이 순서대로 알려 드릴게요</p>' +
      '</div>' +
      '<ol class="jt-cuts">' + lis + '</ol>' +
      '<div class="jt-foot">' +
        '<span class="jt-fl"><span class="jt-dot"></span>비번은 예약 확정 문자로 알려 드려요</span>' +
        '<span class="jt-fl"><span class="jt-dot"></span>불꽃 케이크는 불 붙이기 전에 드세요</span>' +
      '</div>' +
      '</section>';
  }

  /* ------------------------------------------- ② 주문서 6단계 한마디 */
  function orderLineHTML() {
    return '<div class="jt-orderline">' +
      '<div class="jt-avatar">' + img('cherry', 'cry') + '</div>' +
      '<div class="jt-bub">복사만 누르고 가시면 예약이 안 돼요! ' +
        '카톡방 열어서 <b>꼭 붙여넣기</b>까지 해 주세요!' +
        '<div class="jt-line2">복사한 주문서를 카톡방에 먼저 붙여넣기 해서 보내 주셔야 ' +
          '입금 계좌랑 예약 안내를 드려요!</div>' +
        '<div class="jt-steps">' +
          '<span class="jt-step" data-jtstep="1"><b>1단계</b> 주문서 글자 복사하기</span>' +
          '<span class="jt-step" data-jtstep="2"><b>2단계</b> 카톡 열어서 붙여넣기</span>' +
        '</div>' +
      '</div>' +
      '</div>';
  }

  /* ------------------------------------ ② 주문서 3단계 바쏘아 안내 */
  var NOTE3 = '윗면 불타는 종이 문구는 불 붙이는 종이 위에, 바닥판 문구는 케이크 아래 하얀 판에 써져요!';

  function step3NoteHTML() {
    return '<div class="jt-orderline jt-orderline--note">' +
      '<div class="jt-avatar">' + img('mom', 'happy') + '</div>' +
      '<div class="jt-bub">' + NOTE3 + '</div>' +
      '</div>';
  }

  /* 불타는 종이(윗면)와 바닥판 문구 사이, 바닥판 문구 칸 바로 위에 바쏘아가 한마디 합니다.
     불꽃 케이크에서만 보이도록 불타는 종이 영역과 함께 켜고 끕니다. */
  function buildStep3Note() {
    if (document.querySelector('.jt-orderline--note')) { return; }
    var plate = document.querySelector('#wiz [data-wstep="3"] #wPlateMsgField');
    var flame = document.querySelector('#wiz [data-wstep="3"] #wFlameOpts');
    var tmp = document.createElement('div');
    tmp.innerHTML = step3NoteHTML();
    if (plate && plate.parentNode) { plate.parentNode.insertBefore(tmp.firstChild, plate); return; }
    if (flame) { flame.appendChild(tmp.firstChild); }
  }

  function syncStep3Note() {
    var note = document.querySelector('.jt-orderline--note');
    var flame = document.querySelector('#wiz [data-wstep="3"] #wFlameOpts');
    if (!note || !flame) { return; }
    if (flame.hasAttribute('hidden')) { note.setAttribute('hidden', ''); }
    else { note.removeAttribute('hidden'); }
  }

  /* ----------------------------------------------------- ③ 돌아다니기 */
  var stage, sprites = [], activeTab = 'order', hidden = false, quiet = false;

  var CAST = {
    order: ['jjeo'],
    design: ['mom'],
    faq: ['cherry'],
    menu: ['jjeo'],
    gallery: ['cherry'],
    play: ['cherry', 'jjeo', 'mom']
  };
  var LEAD = { order: 'jjeo', design: 'mom', faq: 'cherry', menu: 'jjeo', gallery: 'cherry', play: 'cherry' };

  var ORDER_TALK = {
    jjeo: [
      { char: 'jjeo', kind: 'happy', text: '케이크 사진부터 골라 보세요!' },
      { char: 'jjeo', kind: 'warn', text: '픽업 날짜와 시간도 같이 골라 주세요!' }
    ],
    mom: [
      { char: 'mom', kind: 'happy', text: '맛이랑 크림 색은 제가 도와줄게요!' },
      { char: 'mom', kind: 'warn', text: '진한 색 크림은 얼룩이 질 수 있어요!' }
    ],
    cherry: [
      { char: 'cherry', kind: 'cry', text: '복사만 누르고 가시면 예약이 안 돼요!' },
      { char: 'cherry', kind: 'happy', text: '카톡방에 붙여넣기까지 해 주세요!' }
    ]
  };
  var orderChar = 'jjeo';
  var TABNAME = {
    order: '주문서 쓰기', design: '사진 넣어보기', faq: '궁금한 점',
    menu: '메뉴와 가격', gallery: '디자인 모아보기', play: '쩌쩌비네'
  };

  var TALK = {
    order: [
      { char: 'jjeo', kind: 'happy', text: '케이크 사진부터 골라 보세요!' },
      { char: 'jjeo', kind: 'warn', text: '사진은 카톡에서 + 버튼으로 따로 보내 주세요!' }
    ],
    design: [
      { char: 'mom', kind: 'happy', text: '마음에 드는 사진을 골라 보세요!' },
      { char: 'mom', kind: 'warn', text: '저장한 그림은 주문서에 자동으로 안 들어가요!' }
    ],
    faq: [
      { char: 'cherry', kind: 'happy', text: '무인 픽업은 24시간 언제든 돼요!' },
      { char: 'cherry', kind: 'cry', text: '너무 일찍 오면 아직 단장 중일 수 있어요!' },
      { char: 'cherry', kind: 'happy', text: '보관은 이틀까지가 제일 맛있어요!' }
    ],
    menu: [
      { char: 'jjeo', kind: 'happy', text: '가격은 여기서 한 번에 보실 수 있어요!' },
      { char: 'jjeo', kind: 'warn', text: '급행은 하루 전까지만 돼요!' }
    ],
    gallery: [
      { char: 'cherry', kind: 'happy', text: '지난 케이크들 구경하고 가세요!' },
      { char: 'cherry', kind: 'happy', text: '누르면 크게 볼 수 있어요!' }
    ],
    play: [
      { char: 'cherry', kind: 'happy', text: '나는 체리랑 왕리본이 합쳐져서 태어났어!' },
      { char: 'jjeo', kind: 'happy', text: '케이크는 내가 제일 잘 알아!' },
      { char: 'mom', kind: 'cry', text: '포장은 내가 예쁘게 해 줄게!' }
    ]
  };

  /* -------------------------------------- 돌아다니는 자리와 그 자리 대사 */
  /* 캐릭터가 화면 어디를 지나고 있느냐에 따라 그 자리에 맞는 말을 합니다.
     가운뎃점과 우는 얼굴 글자는 쓰지 않습니다. */
  var ZONE_TALK = {
    hero: {
      jjeo: [{ k: 'happy', t: '어서 오세요! 오늘 케이크 보러 오셨어요?' }],
      mom: [{ k: 'happy', t: '천천히 둘러보고 가세요!' }],
      cherry: [{ k: 'happy', t: '안녕하세요! 나는 체리본이에요!' }]
    },
    xmas: {
      jjeo: [{ k: 'warn', t: '12월 24일이랑 25일 픽업은 일찍 마감돼요!' }],
      mom: [{ k: 'happy', t: '크리스마스 케이크는 리본까지 챙겨 드려요!' }],
      cherry: [{ k: 'cry', t: '크리스마스 예약은 서둘러야 해요!' }]
    },
    order: {
      jjeo: [{ k: 'happy', t: '주문서는 다섯 가지만 고르면 끝나요!' }],
      mom: [{ k: 'happy', t: '사진부터 고르면 예상 금액이 바로 나와요!' }],
      cherry: [{ k: 'cry', t: '주문서는 카톡으로 꼭 보내 주세요!' }]
    },
    photo: {
      jjeo: [{ k: 'happy', t: '갖고 계신 사진으로 먼저 그려 볼 수 있어요!' }],
      mom: [{ k: 'happy', t: '사진을 올리면 케이크에 어떻게 올지 보여 드려요!' }],
      cherry: [{ k: 'happy', t: '사진은 카톡에서 + 버튼으로 보내 주세요!' }]
    },
    photos: {
      jjeo: [{ k: 'happy', t: '요즘 만든 케이크들이에요!' }],
      mom: [{ k: 'happy', t: '누르면 크게 볼 수 있어요!' }],
      cherry: [{ k: 'happy', t: '마음에 드는 디자인은 골라 두세요!' }]
    },
    links: {
      jjeo: [{ k: 'happy', t: '디자인이랑 궁금한 점은 여기서 볼 수 있어요!' }],
      mom: [{ k: 'happy', t: '천천히 하나씩 눌러 보세요!' }],
      cherry: [{ k: 'happy', t: '궁금한 건 궁금한 점에서 찾아보세요!' }]
    },
    info: {
      jjeo: [{ k: 'happy', t: '매장은 대구 달서구 두류동 밤골길 8이에요!' }],
      mom: [{ k: 'happy', t: '매일 오전 10시부터 밤 8시까지 상담돼요!' }],
      cherry: [{ k: 'happy', t: '픽업은 24시간 비대면으로 돼요!' }]
    },
    step: {
      jjeo: [{ k: 'happy', t: '고르는 대로 예상 금액이 바로 나와요!' }],
      mom: [{ k: 'happy', t: '크림 색은 케이크 사진을 보고 골라 주세요!' }],
      cherry: [{ k: 'cry', t: '마지막에 복사해서 카톡으로 보내 주세요!' }]
    },
    menu: {
      jjeo: [{ k: 'happy', t: '대표 메뉴랑 시작 금액은 여기 있어요!' }],
      mom: [{ k: 'happy', t: '사이즈는 1호부터 있어요!' }],
      cherry: [{ k: 'warn', t: '급행은 하루 전까지만 돼요!' }]
    },
    review: {
      jjeo: [{ k: 'happy', t: '생딸기 케이크 실제 사진이에요!' }],
      mom: [{ k: 'happy', t: '크림이 꽉 차서 맛있어요!' }],
      cherry: [{ k: 'happy', t: '후기도 읽어 보세요!' }]
    },
    visit: {
      jjeo: [{ k: 'happy', t: '어린이집이나 유치원 출강도 해요!' }],
      mom: [{ k: 'happy', t: '기관 수업은 미리 상담해 주세요!' }],
      cherry: [{ k: 'happy', t: '아이들이랑 같이 만드는 수업이에요!' }]
    },
    brand: {
      jjeo: [{ k: 'happy', t: '케이크보다 오래 남는 마음으로 만들어요!' }],
      mom: [{ k: 'happy', t: '우리 가족이 하나씩 만들었어요!' }],
      cherry: [{ k: 'happy', t: '이름에 담긴 이야기도 읽어 보세요!' }]
    },
    faq: {
      jjeo: [{ k: 'happy', t: '궁금한 건 여기서 검색해 보세요!' }],
      mom: [{ k: 'happy', t: '보관은 이틀까지가 제일 맛있어요!' }],
      cherry: [{ k: 'happy', t: '무인 픽업은 24시간 언제든 돼요!' }]
    },
    search: {
      jjeo: [{ k: 'happy', t: '찾는 말을 넣으면 바로 나와요!' }],
      mom: [{ k: 'happy', t: '픽업이나 보관도 여기서 물어보세요!' }],
      cherry: [{ k: 'happy', t: '모르는 건 저한테 물어봐도 돼요!' }]
    },
    gallery: {
      jjeo: [{ k: 'happy', t: '지난 케이크들을 폴더별로 모았어요!' }],
      mom: [{ k: 'happy', t: '마음에 드는 사진을 눌러 크게 보세요!' }],
      cherry: [{ k: 'happy', t: '지난 케이크들 구경하고 가세요!' }]
    },
    design: {
      jjeo: [{ k: 'happy', t: '갖고 계신 사진으로 미리 볼 수 있어요!' }],
      mom: [{ k: 'happy', t: '사진을 올리면 바로 보여 드려요!' }],
      cherry: [{ k: 'happy', t: '저장은 주문서에 자동으로 안 들어가요!' }]
    },
    meet: {
      jjeo: [{ k: 'happy', t: '케이크는 내가 제일 잘 알아!' }],
      mom: [{ k: 'happy', t: '포장은 내가 예쁘게 해 줄게!' }],
      cherry: [{ k: 'happy', t: '나는 체리랑 왕리본이 합쳐져서 태어났어!' }]
    },
    webtoon: {
      jjeo: [{ k: 'happy', t: '새벽에도 문 앞 비번으로 꺼내 갈 수 있어요!' }],
      mom: [{ k: 'cry', t: '너무 일찍 오면 아직 단장 중일 수 있어요!' }],
      cherry: [{ k: 'happy', t: '먹기 20분 전에 꺼내 두면 부드러워져요!' }]
    },
    notice: {
      jjeo: [{ k: 'warn', t: '우리 로고와 캐릭터는 소중히 지켜 주세요!' }],
      mom: [{ k: 'warn', t: '무단 도용은 안 돼요!' }],
      cherry: [{ k: 'cry', t: '우리 가족은 저작권으로 지켜지고 있어요!' }]
    }
  };

  /* 화면에 보이는 구역: [찾을 자리, 그 자리에서 할 말] */
  var ZONES = [
    ['#hlXmas', 'xmas'],
    ['#hlOrder', 'order'],
    ['#hlPhoto', 'photo'],
    ['.hl-links', 'links'],
    ['#hlMore', 'links'],
    ['#hlPhotos', 'photos'],
    ['.hl-info', 'info'],
    ['#wiz .wstep.on', 'step'],
    ['#strawReview', 'review'],
    ['#classVisit', 'visit'],
    ['#brandStory', 'brand'],
    ['#faqCats', 'faq'],
    ['#faqCard', 'faq'],
    ['#faqSearch', 'search'],
    ['#galleryFolders', 'gallery'],
    ['#galleryView', 'gallery'],
    ['#panel-design .panel-head', 'design'],
    ['.jt-meet', 'meet'],
    ['.jt-card', 'webtoon'],
    ['#panel-menu .card', 'menu']
  ];

  var roam = { zones: [], zoneAt: 0, avoid: { at: 0, hard: [], soft: [] }, scrollAt: 0, frames: 0, fr: 0 };
  var HARD_SEL = 'a,button,input,textarea,select,summary,[role="button"],.tab,.jt-point,.jt-ring,.jt-shout,.jt-back,.jt-nap,.hl-line';
  var SOFT_SEL = 'p,h1,h2,h3,h4,li,.hl-line,.wtitle,.panel-title,.jt-title,.jt-say,.jt-me-line';

  function buildStage() {
    stage = document.createElement('div');
    stage.id = 'jtStage';
    stage.setAttribute('aria-hidden', 'true');
    document.body.appendChild(stage);
    var b = bounds();
    var vw = window.innerWidth;
    ['jjeo', 'mom', 'cherry'].forEach(function (c, i) {
      var el = document.createElement('div');
      el.className = 'jt-sprite';
      el.innerHTML = '<img src="' + BASE + c + '-happy.png" alt="">' +
        '<div class="jt-bub"></div>';
      stage.appendChild(el);
      var x0 = clamp(24 + i * (vw - 120) / 3, 14, vw - 52);
      var y0 = clamp(b.top + 30 + i * 46, b.top, b.bottom);
      var s = {
        el: el, imgEl: el.querySelector('img'), bub: el.querySelector('.jt-bub'),
        char: c, x: x0, y: y0, tx: x0, ty: y0, wait: 500 * i, flip: 1, lane: i,
        zone: '', ti: 0
      };
      s.el.style.display = 'none';
      sprites.push(s);
    });
    requestAnimationFrame(step);
    cycleTalk(1400);
    /* 검수용: 주소에 roamtest=1을 붙였을 때만 열리는 작은 창 */
    if (/[?&]roamtest=1(\b|&|$)/.test(location.search)) {
      window.__jtRoam = { sprites: sprites, bubbleFor: bubbleFor, bounds: bounds, zoneSpots: zoneSpots, talk: ZONE_TALK, roam: roam, pickPoint: pickPoint };
    }
  }

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  /* 캐릭터가 돌아다닐 수 있는 화면 범위 (머리말과 탭바는 비켜 갑니다) */
  function bounds() {
    var vh = window.innerHeight, top = 74, bottom = vh - 46;
    var bar = document.querySelector('.tabbar');
    if (bar) {
      var br = bar.getBoundingClientRect();
      if (br.top > 0 && br.top < vh) { bottom = Math.min(bottom, br.top - 42); }
    }
    var hero = document.querySelector('.hero');
    if (hero) {
      var hr = hero.getBoundingClientRect();
      if (hr.bottom > 40) { top = Math.max(top, hr.bottom + 16); }
    }
    if (bottom - top < 180) { top = Math.max(56, bottom - 220); }
    return { top: top, bottom: bottom };
  }

  /* 지금 화면에 보이는 구역 칸들 */
  function zoneSpots() {
    var now = Date.now();
    if (roam.zones.length && now - roam.zoneAt < 700) { return roam.zones; }
    var b = bounds(), vw = window.innerWidth, out = [];
    ZONES.forEach(function (z) {
      var els = document.querySelectorAll(z[0]);
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.closest('#jtStage, #jtPaws')) { continue; }
        var r = el.getBoundingClientRect();
        if (r.width < 40 || r.height < 24) { continue; }
        var t = Math.max(b.top, r.top + 6), bt = Math.min(b.bottom, r.bottom - 6);
        var l = Math.max(12, r.left), rt = Math.min(vw - 50, r.right);
        if (bt - t < 24 || rt - l < 30) { continue; }
        out.push({ key: z[1], l: l, t: t, r: rt, b: bt, area: (rt - l) * (bt - t) });
      }
    });
    roam.zones = out;
    roam.zoneAt = now;
    return out;
  }

  /* 그 자리가 어느 구역 안인지 (가장 작은 구역을 고릅니다) */
  function keyAt(px, py) {
    var spots = zoneSpots(), best = '', area = 1e12;
    for (var i = 0; i < spots.length; i++) {
      var s = spots[i];
      if (px >= s.l && px <= s.r && py >= s.t && py <= s.b && s.area < area) {
        best = s.key; area = s.area;
      }
    }
    return best;
  }

  function collectRects(sel, pad, out) {
    var vh = window.innerHeight, els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest('#jtStage, #jtPaws, #jjupIntro, #jiAfterglow')) { continue; }
      var r = el.getBoundingClientRect();
      if (r.width < 2 || r.height < 2 || r.bottom < -8 || r.top > vh + 8) { continue; }
      out.push({ l: r.left - pad, t: r.top - pad, r: r.right + pad, b: r.bottom + pad });
    }
  }

  /* 버튼과 입력칸, 글자 자리를 다시 재어 둡니다 (조금씩만 새로 잽니다) */
  function refreshAvoid(force) {
    var now = Date.now();
    if (!force && now - roam.avoid.at < 1600) { return; }
    var hard = [], soft = [];
    collectRects(HARD_SEL, 8, hard);
    collectRects(SOFT_SEL, 2, soft);
    roam.avoid = { at: now, hard: hard, soft: soft };
  }

  function hitBox(x, y, w, h, rects) {
    for (var i = 0; i < rects.length; i++) {
      var r = rects[i];
      if (x + w > r.l && x < r.r && y + h > r.t && y < r.b) { return r; }
    }
    return null;
  }

  /* 글자를 얼마나 덮는지 (0이면 글자를 안 가립니다) */
  function softCost(x, y) {
    var w = 38, h = 38, sum = 0, rects = roam.avoid.soft;
    for (var i = 0; i < rects.length; i++) {
      var r = rects[i];
      var ox = Math.min(x + w, r.r) - Math.max(x, r.l);
      var oy = Math.min(y + h, r.b) - Math.max(y, r.t);
      if (ox > 0 && oy > 0) { sum += ox * oy; }
    }
    return sum / (w * h);
  }

  function nearCost(s, x, y) {
    var c = 0;
    sprites.forEach(function (o) {
      if (o === s || o.el.style.display === 'none') { return; }
      var d = Math.sqrt(Math.pow(o.x - x, 2) + Math.pow(o.y - y, 2));
      if (d < 84) { c += (84 - d) / 42; }
    });
    return c;
  }

  /* 다음에 걸어갈 자리: 화면 위아래 세 구간을 고루 돌고, 구역 위아래 빈 자리도 봅니다 */
  function pickPoint(s) {
    refreshAvoid();
    var b = bounds(), vw = window.innerWidth;
    var spots = zoneSpots();
    var best = null, bestCost = 1e9;
    /* 때때로 화면을 세 동강 내어 위, 중간, 아래를 골고루 걷습니다 */
    var free = Math.random() < 0.4;
    var bandT = b.top, bandB = b.bottom;
    if (free) {
      var third = (b.bottom - b.top) / 3;
      var k = (Math.random() * 3) | 0;
      bandT = b.top + third * k;
      bandB = b.top + third * (k + 1);
    }
    for (var i = 0; i < 30; i++) {
      var z, branch;
      if (!free && spots.length && Math.random() < 0.75) {
        z = spots[(Math.random() * spots.length) | 0];
        branch = Math.random();
        if (branch < 0.3) { z = { key: z.key, l: z.l, r: z.r, t: z.t - 42, b: z.t - 8 }; }        // 구역 바로 위
        else if (branch < 0.55) { z = { key: z.key, l: z.l, r: z.r, t: z.b + 8, b: z.b + 42 }; }  // 구역 바로 아래
      } else {
        z = { key: '', l: 14, r: vw - 52, t: bandT, b: bandB };
      }
      var px = clamp(z.l + Math.random() * Math.max(1, z.r - z.l), 12, vw - 52);
      var py = clamp(z.t + Math.random() * Math.max(1, z.b - z.t), b.top, b.bottom);
      if (hitBox(px, py, 38, 40, roam.avoid.hard)) { continue; }
      var cost = softCost(px, py) + nearCost(s, px, py);
      /* 가까운 자리만 맴돌지 않고 화면 위아래를 고루 걷도록 멀리 가는 쪽을 살짝 미룹니다 */
      if (s && Math.abs(py - s.y) < 110 && Math.abs(px - s.x) < 150) { cost += 0.18; }
      if (free) {
        /* 빈 구간을 고른 때는 그 구간 안에서 가장 덜 가리는 자리로 정합니다 */
        if (cost < 1.2) { best = { x: px, y: py }; break; }
        if (cost < bestCost) { bestCost = cost; best = { x: px, y: py }; }
        continue;
      }
      if (cost < bestCost) { bestCost = cost; best = { x: px, y: py }; }
      if (cost < 0.03) { break; }
    }
    if (!best) { best = { x: 14 + Math.random() * (vw - 66), y: b.bottom - 4 }; }
    return best;
  }

  function step() {
    if (!hidden) {
      var now = Date.now();
      roam.fr++;
      refreshAvoid();
      sprites.forEach(function (s) {
        if (s.el.style.display === 'none') { return; }
        var held = s.hold && now < s.hold;
        if (!held) {
          if (s.wait > 0) {
            s.wait -= 16;
            s.zone = keyAt(s.x + 19, s.y + 34);
          } else {
            var dx = s.tx - s.x, dy = s.ty - s.y;
            var d = Math.sqrt(dx * dx + dy * dy);
            if (d < 5) {
              s.wait = 900 + Math.random() * 1800;
              s.zone = keyAt(s.x + 19, s.y + 34) || s.zone;
              var p = pickPoint(s);
              s.tx = p.x; s.ty = p.y;
              if (s.tx < s.x - 2) { s.flip = -1; } else if (s.tx > s.x + 2) { s.flip = 1; }
            } else {
              var sp = 1.15;
              s.x += (dx / d) * Math.min(sp, d);
              s.y += (dy / d) * Math.min(sp, d);
              s.zone = keyAt(s.x + 19, s.y + 34) || '';
            }
          }
        }
        var bob = (s.wait > 0 || held) ? 0 : Math.sin(now / 900 + s.lane) * 2;
        s.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + (s.y + bob).toFixed(1) + 'px,0)';
        if (s.flip !== s.drawnFlip) {
          s.drawnFlip = s.flip;
          s.imgEl.style.transform = 'scaleX(' + s.flip + ')';
        }
        /* 버튼이나 입력칸 위를 지날 때는 살짝 비쳐 보이게 합니다 (가끔만 검사) */
        if ((roam.fr % 4) === 0) {
          var over = hitBox(s.x, s.y + bob, 36, 38, roam.avoid.hard);
          var op = over ? '0.45' : '';
          if (op !== s.op) { s.op = op; s.el.style.opacity = op; }
        }
      });
    }
    requestAnimationFrame(step);
  }

  function cycleTalk(delay) {
    setTimeout(function () {
      if (hidden || quiet || guide.on || busy) { cycleTalk(1800); return; }
      if (document.querySelector('.jt-point--tip') || document.querySelector('.jt-point--land')) {
        cycleTalk(2400); return;
      }
      var vis = sprites.filter(function (s) {
        var still = s.wait > 0 || (Math.abs(s.tx - s.x) < 6 && Math.abs(s.ty - s.y) < 6);
        return s.el.style.display !== 'none' && !s.el.classList.contains('jt-running') && still;
      });
      if (!vis.length) { cycleTalk(1400); return; }
      var s = vis[(Math.random() * vis.length) | 0];
      /* 버튼이나 입력칸 위에 서 있을 때는 말하지 않고 지나갑니다 */
      if (hitBox(s.x, s.y, 36, 38, roam.avoid.hard)) { cycleTalk(1600); return; }
      var pool = linesFor(s);
      if (!pool || !pool.length) { cycleTalk(2800); return; }
      s.ti = (s.ti || 0) + 1;
      var msg = pool[s.ti % pool.length];
      bubbleFor(s, msg.t || msg.text, msg.k || msg.kind || 'happy', 3200);
      cycleTalk(6800);
    }, delay);
  }

  /* 지금 서 있는 자리의 대사를 먼저 꺼내고, 없으면 탭 대사로 넘어갑니다 */
  function linesFor(s) {
    var z = s.zone && ZONE_TALK[s.zone];
    if (z && z[s.char] && z[s.char].length) { return z[s.char]; }
    var pool = TALK[activeTab] || TALK.order;
    return pool.filter(function (m) { return m.char === s.char; });
  }

  /* 말풍선이 화면 밖으로 잘리지 않게 좌우를 안쪽으로 밀어 넣습니다 */
  function clampBubIn(s) {
    var vw = window.innerWidth;
    s.bub.style.marginLeft = '0px';
    var br = s.bub.getBoundingClientRect();
    if (!br.width) { return; }
    var dx = 0;
    if (br.right > vw - 10) { dx = (vw - 10) - br.right; }
    if (br.left + dx < 10) { dx = 10 - br.left; }
    s.bub.style.marginLeft = dx.toFixed(1) + 'px';
  }

  function bubbleFor(s, text, kind, ms) {
    if (!s) { return; }
    s.imgEl.src = BASE + s.char + '-' + kind + '.png';
    s.bub.textContent = text;
    s.el.classList.add('show', 'walk');
    /* 말풍선이 떠 있는 동안은 잠깐 서 있어 끝이 잘리지 않게 합니다 */
    s.hold = Date.now() + (ms || 3800) + 80;
    s.el.classList.toggle('jt-below', s.y < bounds().top + 6);
    clampBubIn(s);
    clearTimeout(s._t);
    s._t = setTimeout(function () { s.el.classList.remove('show'); }, ms || 3800);
  }

  /* 담당이 바뀔 때: 팔이 짧아 하이파이브 대신 머리 콩! 하고 "바통 터치!" */
  var busy = false;

  function burstAt(x, y, word) {
    var el = document.createElement('div');
    el.className = 'jt-burst';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.innerHTML = '<span class="jb-ray"></span><span class="jb-star">✦</span>' +
      '<span class="jb-clap">' + (word || '짝!') + '</span>';
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('go'); }, 30);
    setTimeout(function () { el.remove(); }, 900);
  }

  function doHandover(outChar, inChar, label) {
    var out = sprites.filter(function (s) { return s.char === outChar; })[0];
    var inc = sprites.filter(function (s) { return s.char === inChar; })[0];
    if (!out || !inc || outChar === inChar) { return false; }
    sprites.forEach(function (s) {
      if (s !== out && s !== inc) { s.el.style.display = 'none'; s.el.classList.remove('show'); }
    });
    var vw = window.innerWidth;
    var meetX = clamp(vw / 2, 112, vw - 112);
    var bd = bounds();
    var y = clamp(out.y || (bd.bottom - 40), bd.top + 6, bd.bottom - 6);
    busy = true;
    quiet = true;
    out.hold = Date.now() + 1600;
    inc.hold = Date.now() + 1600;
    out.y = y; inc.y = y;
    out.el.style.transform = 'translate3d(' + out.x + 'px,' + y + 'px,0)';
    inc.el.style.transform = 'translate3d(' + inc.x + 'px,' + y + 'px,0)';
    inc.el.style.display = ''; inc.el.classList.remove('show');
    out.el.style.display = ''; out.el.classList.remove('show');
    out.wait = 0; inc.wait = 0;
    out.tx = meetX - 44; out.ty = y;
    inc.tx = meetX + 4; inc.ty = y;
    out.flip = 1; inc.flip = -1;
    out.imgEl.style.transform = 'scaleX(1)';
    inc.imgEl.style.transform = 'scaleX(-1)';

    setTimeout(function () {
      out.imgEl.style.transform = 'scaleX(1) rotate(15deg)';
      inc.imgEl.style.transform = 'scaleX(-1) rotate(15deg)';
      burstAt(meetX - 4, y + 16, '콩!');
      hearts(meetX - 4, y - 2);
      shout(meetX - 4, y - 66, '바통 터치!');
    }, 560);

    setTimeout(function () {
      out.el.classList.remove('show');
      out.el.style.display = 'none';
      inc.imgEl.style.transform = 'scaleX(1) rotate(0deg)';
      inc.tx = clamp(meetX + 36, 86, vw - 62);
    }, 1240);

    setTimeout(function () {
      quiet = guide.on;
      bubbleFor(inc, label, 'happy', 1900);
      busy = false;
    }, 1500);
    return true;
  }

  function batonPass(prevTab, nextTab) {
    var prevCast = CAST[prevTab] || ['jjeo'];
    var nextCast = CAST[nextTab] || ['jjeo'];
    var prevLead = LEAD[prevTab] || 'jjeo';
    var nextLead = LEAD[nextTab] || 'jjeo';

    // 새 담당이 아닌 캐릭터는 조용히 들어감
    var out = sprites.filter(function (s) {
      return prevCast.indexOf(s.char) > -1 && nextCast.indexOf(s.char) === -1;
    })[0];
    var inc = sprites.filter(function (s) { return s.char === nextLead; })[0];

    sprites.forEach(function (s) {
      var is = nextCast.indexOf(s.char) > -1;
      if (!is && s !== out) { s.el.style.display = 'none'; s.el.classList.remove('show'); }
    });

    // 1) 같은 담당이 이어서 맡는 창이면 교대 없이 그대로
    if (!inc || prevTab === '' || prevLead === nextLead || !out) {
      sprites.forEach(function (s) {
        var is = nextCast.indexOf(s.char) > -1;
        s.el.style.display = is ? '' : 'none';
        if (is) { s.wait = 0; s.ty = clamp(s.y, bounds().top, bounds().bottom); }
      });
      busy = false;
      return;
    }

    // 2) 담당이 바뀌면: 머리 콩! 하고 바통 터치
    var done = doHandover(out.char, inc.char, '안녕! 내가 ' + TABNAME[nextTab] + ' 도와줄게!');
    if (!done) {
      sprites.forEach(function (s) {
        s.el.style.display = nextCast.indexOf(s.char) > -1 ? '' : 'none';
      });
      busy = false;
    }
  }

  /* 머리 부딪힐 때 뿅뿅뿅 하트 3개 */
  function hearts(x, y) {
    var wrap = document.createElement('div');
    wrap.className = 'jt-hearts';
    wrap.style.left = x + 'px';
    wrap.style.top = y + 'px';
    wrap.innerHTML = '<i>♥</i><i>♥</i><i>♥</i>';
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 1700);
  }

  /* 하이파이브 직후 크게 외치는 말풍선 */
  function shout(x, y, text) {
    var el = document.createElement('div');
    el.className = 'jt-shout';
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.textContent = text;
    document.body.appendChild(el);
    setTimeout(function () { el.classList.add('go'); }, 20);
    setTimeout(function () { el.classList.add('out'); }, 950);
    setTimeout(function () { el.remove(); }, 1450);
  }

  /* 처음 설치할 때 담당만 보이게 */
  function syncCast(nextTab) {
    var next = CAST[nextTab] || ['jjeo'];
    sprites.forEach(function (s) {
      var is = next.indexOf(s.char) > -1;
      s.el.style.display = is ? '' : 'none';
      if (is) {
        var bd = bounds();
        s.y = clamp(s.y, bd.top, bd.bottom);
        s.tx = s.x; s.ty = s.y;
        s.zone = keyAt(s.x + 19, s.y + 34);
        s.el.style.transform = 'translate3d(' + s.x + 'px,' + s.y + 'px,0)';
      }
    });
  }

  /* -------------------------------------- 주문서 6단계 담당 (1~2 / 3~4 / 5~6) */
  function wizStep() {
    if (document.body.getAttribute('data-tab') !== 'order') { return 0; }
    if (document.body.classList.contains('home-landing')) { return 0; }
    var w = document.getElementById('wiz');
    if (!w) { return 0; }
    var on = w.querySelector('.wstep.on');
    return on ? (Number(on.getAttribute('data-wstep')) || 0) : 0;
  }

  function stepChar(n) {
    if (!n) { return 'jjeo'; }
    if (n <= 2) { return 'jjeo'; }
    if (n <= 4) { return 'mom'; }
    return 'cherry';
  }

  function maybeOrderCast() {
    if (busy || document.body.getAttribute('data-tab') !== 'order') { return; }
    var n = wizStep();
    var c = stepChar(n);

    if (n === 6) { showCopyGuide(); } else { hideCopyGuide(); }

    if (c === orderChar) { return; }
    var prev = orderChar;
    orderChar = c;
    CAST.order = [c];
    LEAD.order = c;
    TALK.order = ORDER_TALK[c];
    if (sprites.length) { doHandover(prev, c, '이제 내가 도와줄게!'); }
  }

  function watchWizard() {
    var w = document.getElementById('wiz');
    if (!w || !window.MutationObserver) { return; }
    var t = null;
    var ob = new MutationObserver(function () {
      if (t) { return; }
      t = setTimeout(function () { t = null; syncStep3Note(); maybeOrderCast(); }, 90);
    });
    ob.observe(w, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
    // 첫 화면에서 주문서로 들어올 때
    ['hlOrder', 'hlXmas'].forEach(function (id) {
      var b = document.getElementById(id);
      if (b) { b.addEventListener('click', function () { setTimeout(maybeOrderCast, 320); }); }
    });
    maybeOrderCast();
  }

  /* ------------------------------------------- 6단계 복사 버튼 안내 */
  /* --------------- 등장 연출: 화면 모서리에서 총총총 + 체리 하트 발자국 --------------- */
  /* 체리 모양 하트 (하트 몸통에 체리 꼭지와 잎) */
  var PAW = '<svg class="jt-paw" viewBox="0 0 16 16" aria-hidden="true">' +
    '<path d="M8 14.7C4.7 12.5 1.7 10 1.7 6.9 1.7 4.6 3.4 3 5.5 3c1.2 0 2.1.6 2.5 1.4C8.4 3.6 9.3 3 10.5 3c2.1 0 3.8 1.6 3.8 3.9 0 3.1-3 5.6-6.3 7.8z" fill="#F0577A"/>' +
    '<path d="M8 3.6C8.5 2 9.9 1.1 11.6 1.1" stroke="#7FAF63" stroke-width="1.2" fill="none" stroke-linecap="round"/>' +
    '<path d="M9.7 2.4c.8-.9 1.9-1.3 3-1.2-.3 1.1-1 1.9-2.1 2.3" fill="#A9D48B"/>' +
    '</svg>';
  var pawLayerEl = null;

  function pawLayer() {
    if (!pawLayerEl) {
      pawLayerEl = document.createElement('div');
      pawLayerEl.id = 'jtPaws';
      pawLayerEl.setAttribute('aria-hidden', 'true');
      document.body.appendChild(pawLayerEl);
    }
    return pawLayerEl;
  }

  function dropPaw(x, y, size) {
    var el = document.createElement('div');
    el.className = 'jt-pawwrap';
    el.style.left = x.toFixed(1) + 'px';
    el.style.top = y.toFixed(1) + 'px';
    el.style.setProperty('--jt-paw-size', (size || 8).toFixed(1) + 'px');
    el.style.setProperty('--jt-paw-rot', (Math.random() * 34 - 17).toFixed(0) + 'deg');
    el.innerHTML = PAW;
    pawLayer().appendChild(el);
    setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 2400);
  }

  function clearPaws() {
    if (pawLayerEl) { pawLayerEl.innerHTML = ''; }
  }

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  /* 캐릭터가 화면 모서리에서 짧은 다리로 통통 튀며 총총총 뛰어 들어옵나다.
     지나간 자리에는 체리 하트 발자국이 넓은 간격으로 찍히고, 조금 지나면 흐려져 사라집니다. */
  function runIn(p) {
    if (!p || !p.querySelector('img') || reducedMotion()) { return; }
    var vw = window.innerWidth, vh = window.innerHeight;
    var r = p.getBoundingClientRect();
    var to = { x: r.left, y: r.top, w: r.width, h: r.height };
    var feet = { x: to.x + to.w / 2, y: to.y + to.h - 4 };
    var corners = [[-18, -16], [vw + 18, -16], [-18, vh + 16], [vw + 18, vh + 16]];
    var from = corners[0], bd = Infinity;
    corners.forEach(function (c) {
      var d = Math.sqrt(Math.pow(c[0] - feet.x, 2) + Math.pow(c[1] - feet.y, 2));
      if (d < bd) { bd = d; from = c; }
    });
    // 촬영용: 주소에 runslow=1을 붙이면 뛰는 장면을 천천히 보여 줍니다 (일반 방문에는 영향 없음)
    var slow = /[?&]runslow=1(\b|&|$)/.test(location.search) ? 3 : 1;
    var dur = Math.min(1000, Math.max(620, bd * 1.9)) * slow;
    var hops = Math.max(4, Math.round(bd / 70));
    // 모서리에서 곧장 오면 화면 가장자리에 붙어 달리게 되니, 가운데 쪽으로 살짝 휘어 들어옵니다
    var vx = to.x - from[0], vy = to.y - from[1];
    var vlen = Math.sqrt(vx * vx + vy * vy) || 1;
    var nx = -vy / vlen, ny = vx / vlen;
    var mx = (from[0] + to.x) / 2 + nx * 40, my = (from[1] + to.y) / 2 + ny * 40;
    if (Math.abs(mx - vw / 2) > Math.abs((from[0] + to.x) / 2 - vw / 2)) { nx = -nx; ny = -ny; }
    var bow = Math.min(72, bd * 0.2);
    var t0 = null, last = null, alive = true;
    p.classList.add('jt-running');

    function frame(ts) {
      if (!alive) { return; }
      if (!p.isConnected) { alive = false; return; }
      if (t0 == null) { t0 = ts; }
      var t = Math.min(1, (ts - t0) / dur);
      var e = 1 - Math.pow(1 - t, 3);   // 처음엔 빠르게 들어와 끝에서 살랑 멈춤
      var arc = Math.sin(e * Math.PI) * bow;
      var x = from[0] + (to.x - from[0]) * e + nx * arc;
      var y = from[1] + (to.y - from[1]) * e + ny * arc;
      var ph = t * Math.PI * hops;
      var hop = Math.abs(Math.sin(ph)) * (1 - t * 0.6) * 15;
      var tilt = Math.sin(ph) * 5 * (1 - t);
      var squash = 1 + Math.cos(ph * 2) * 0.05 * (1 - t);
      p.style.transform = 'translate3d(' + (x - to.x).toFixed(1) + 'px,' +
        (y - to.y - hop).toFixed(1) + 'px,0) rotate(' + tilt.toFixed(1) + 'deg) scaleY(' + squash.toFixed(3) + ')';
      var fx = x + to.w / 2, fy = y + to.h - 4;
      var onScreen = fx > 4 && fx < window.innerWidth - 4 && fy > 4 && fy < window.innerHeight - 4;
      if (onScreen && (!last || Math.sqrt(Math.pow(fx - last.x, 2) + Math.pow(fy - last.y, 2)) >= 46)) {
        dropPaw(fx, fy, 12 + Math.random() * 4);
        last = { x: fx, y: fy };
      }
      if (t < 1) { requestAnimationFrame(frame); return; }
      alive = false;
      p.style.transform = '';
      p.classList.remove('jt-running');
    }
    requestAnimationFrame(frame);
  }

  var guide = { on: false, rings: [], char: null, idx: 0, lock: false, timer: 0, raf: 0, ranIn: false };

  function makePointer(char, kind, text, side) {
    var p = document.createElement('div');
    p.className = 'jt-point jt-point--small' + (side === 'below' ? ' jt-below' : '');
    p.innerHTML = (text ? '<div class="jt-bub">' + text + '</div>' : '') + img(char, kind);
    document.body.appendChild(p);
    return p;
  }

  function showCopyGuide() {
    var a = document.getElementById('wCopyStep');
    var b = document.getElementById('wOpenKakao');
    if (!a || !b) { return; }
    if (guide.on) { return; }
    guide.on = true;
    quiet = true;
    guide.idx = 0;
    guide.lock = false;
    guide.ranIn = false;
    guide.rings = [];
    [a, b].forEach(function (target) {
      var r = document.createElement('div');
      r.className = 'jt-ring jt-ring--btn';
      document.body.appendChild(r);
      guide.rings.push({ el: r, target: target });
    });
    // 캐릭터는 버튼 오른끝 빈 자리에 서서 버튼을 알려 줍니다 (손가락 없음)
    guide.char = makePointer('cherry', 'happy', '', '');
    layoutCopyGuide();
    syncGuideChip();
    guide.raf = setInterval(layoutCopyGuide, 90);
    // 1단계를 누르면 곧바로 2단계 차례로 넘어가요
    if (!a._jtClick) {
      a._jtClick = true;
      a.addEventListener('click', function () {
        setTimeout(function () { focusSecond(); }, 60);
      });
    }
    if (!b._jtClick) {
      b._jtClick = true;
      b.addEventListener('click', function () { hideCopyGuide(); });
    }
  }

  /* 지금 눌러야 하는 단계 칩을 카드 안에서 같이 켜 줍니다 (말풍선 대신) */
  function syncGuideChip() {
    var on = guide.on ? (guide.lock ? 2 : guide.idx + 1) : 0;
    var n = document.querySelectorAll('.jt-step');
    for (var i = 0; i < n.length; i++) {
      n[i].classList.toggle('jt-step--on', Number(n[i].getAttribute('data-jtstep')) === on);
    }
  }

  function setGuideSide() {
    syncGuideChip();
  }

  function focusSecond() {
    if (!guide.on || !guide.char) { return; }
    guide.lock = true;
    guide.idx = 1;
    setGuideSide();
    guide.rings.forEach(function (r) { r.el.classList.toggle('jt-ring--dim', r.target.id === 'wCopyStep'); });
    layoutCopyGuide();
  }

  function layoutCopyGuide() {
    if (!guide.on) { return; }
    var vh = window.innerHeight;
    guide.rings.forEach(function (r) {
      var q = r.target.getBoundingClientRect();
      var vis = q.bottom > 60 && q.top < vh - 60 && q.width > 0;
      r.el.style.display = vis ? '' : 'none';
      if (!vis) { return; }
      r.el.style.left = (q.left - 5) + 'px';
      r.el.style.top = (q.top - 5) + 'px';
      r.el.style.width = (q.width + 10) + 'px';
      r.el.style.height = (q.height + 10) + 'px';
    });
    if (guide.char) {
      var target = guide.lock || guide.idx === 1 ? document.getElementById('wOpenKakao') : document.getElementById('wCopyStep');
      var q = target ? target.getBoundingClientRect() : null;
      var vis = q && q.bottom > 60 && q.top < vh - 60 && q.width > 0;
      guide.char.style.display = vis ? '' : 'none';
      if (vis) {
        var left = clamp(q.right - 44, 6, window.innerWidth - 50);
        guide.char.style.left = left + 'px';
        guide.char.style.top = (q.top + q.height / 2 - 25) + 'px';
        // 버튼 오른끝에 캐릭터만 놓습니다. 가리키는 손가락은 쓰지 않습니다.
        guide.char.setAttribute('data-target', target ? target.id : '');
        // 버튼이 처음 화면에 들어올 때 한 번만 충총총 뛰어 들어옵니다
        if (!guide.ranIn) { guide.ranIn = true; runIn(guide.char); }
      }
    }
  }

  /* 말풍선이 화면 밖으로 나가지 않게 안쪽으로 밀어 줍니다 */
  function clampBub(p) {
    var b = p.querySelector('.jt-bub');
    if (!b) { return; }
    b.style.marginLeft = '0px';
    var r = b.getBoundingClientRect();
    var vw = window.innerWidth;
    var dx = 0;
    if (r.right > vw - 12) { dx = (vw - 12) - r.right; }
    if (r.left + dx < 12) { dx = 12 - r.left; }
    b.style.marginLeft = dx + 'px';
  }

  function hideCopyGuide() {
    if (!guide.on) { return; }
    guide.on = false;
    quiet = false;
    clearInterval(guide.raf);
    clearInterval(guide.timer);
    clearPaws();
    guide.rings.forEach(function (r) { r.el.remove(); });
    if (guide.char) { guide.char.remove(); }
    guide.rings = [];
    guide.char = null;
    syncGuideChip();
  }

  /* 캐릭터가 거슬릴 때만 쓰는 작은 버튼 (캐릭터 자체는 눌리지 않아요) */
  function buildNap() {
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'jtNap'; b.className = 'jt-nap';
    b.setAttribute('aria-label', '캐릭터 잠깐 숨기기');
    b.title = '캐릭터 잠깐 숨기기';
    b.textContent = '😴';
    b.addEventListener('click', function () {
      hidden = true;
      sprites.forEach(function (s) { s.el.classList.remove('show'); });
      // 버튼 이름 그대로 캐릭터를 잠깐 화면에서 감춥니다 (돌아다니는 캐릭터는 stage 안에 있음)
      if (stage) { stage.style.display = 'none'; }
      b.textContent = '🙂';
      b.setAttribute('aria-label', '캐릭터 다시 보기');
      clearTimeout(b._t);
      b._t = setTimeout(function () {
        hidden = false;
        if (stage) { stage.style.display = ''; }
        b.textContent = '😴';
        b.setAttribute('aria-label', '캐릭터 잠깐 숨기기');
      }, 45000);
    });
    document.body.appendChild(b);
  }

  /* ------------------------------------------------------------- ④ 뒤로 가기 */
  var backBtn;
  function buildBack() {
    backBtn = document.createElement('button');
    backBtn.type = 'button';
    backBtn.className = 'jt-back';
    backBtn.innerHTML = '<span aria-hidden="true">←</span>';
    backBtn.setAttribute('aria-label', '처음 화면으로 돌아가기');
    backBtn.title = '처음 화면으로';
    backBtn.addEventListener('click', function () {
      go('order');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    document.body.appendChild(backBtn);
    syncBack();
    var tabs = document.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      tabs[i].addEventListener('click', function () {
        setTimeout(function () { syncBack(); }, 60);
      });
    }
  }
  function syncBack() {
    var tab = document.body.getAttribute('data-tab') || 'order';
    backBtn.classList.toggle('on', tab !== 'order');
  }

  function go(name) {
    var t = document.querySelector('.tab[data-tab="' + name + '"]');
    if (t) { t.click(); }
    var play = document.getElementById('panel-play');
    if (play && name !== 'play') { play.classList.remove('is-active'); }
    activeTab = name;
    syncBack();
  }

  /* ------------------------------------------------------- ⑤ 가리키는 안내 */
  function clearPoint() {
    var p = document.querySelector('.jt-point.jt-point--tip');
    var r = document.querySelector('.jt-ring.jt-ring--tip');
    if (p) { p.remove(); }
    if (r) { r.remove(); }
    clearPaws();
  }

  function pointAt(el, char, kind, text, opt) {
    clearPoint();
    if (!el) { return; }
    var b = el.getBoundingClientRect();
    if (b.bottom < 70 || b.top > window.innerHeight - 80) { return; }
    hideCopyGuide();
    sprites.forEach(function (s) { s.el.classList.remove('show'); });
    var o = opt || {};
    var ring = document.createElement('div');
    ring.className = 'jt-ring jt-ring--tip';
    ring.style.left = (b.left - 4) + 'px';
    ring.style.top = (b.top - 4) + 'px';
    ring.style.width = (b.width + 8) + 'px';
    ring.style.height = (b.height + 8) + 'px';
    document.body.appendChild(ring);

    var p = document.createElement('div');
    p.className = 'jt-point jt-point--tip';
    var px = (o.left == null) ? clamp(b.right - 44, 8, window.innerWidth - 62) : o.left;
    var py = (o.top == null) ? b.top - 56 : o.top;
    if (py < 70 && o.top == null) { py = b.bottom + 6; p.classList.add('jt-below'); }
    p.style.left = px + 'px';
    p.style.top = py + 'px';
    if (o.w) { p.style.width = o.w + 'px'; }
    p.innerHTML = '<div class="jt-bub">' + text + '</div>' + img(char, kind);
    document.body.appendChild(p);
    if (o.bub) { layoutFreeBub(p, o.bub); }
    clampBub(p);
    runIn(p);
    setTimeout(clearPoint, 9000);
    if (!pointAt._scroll) {
      pointAt._scroll = true;
      window.addEventListener('scroll', function () {
        if (document.querySelector('.jt-point--tip') && window.pageYOffset !== pointAt._y) { clearPoint(); }
      }, { passive: true });
    }
    pointAt._y = window.pageYOffset;
  }

  /* 캐릭터와 따로 떨어져 화면 빈 자리에 놓는 말풍선 (첫 화면, 궁금한 점)
     fit을 주면 그 높이 안에 한 줄로 들어가게 글자 크기를 줄입니다. */
  function layoutFreeBub(p, pos) {
    var bub = p.querySelector('.jt-bub');
    if (!bub) { return; }
    var vw = window.innerWidth;
    var w = Math.min(pos.w || 236, vw - 24);
    bub.classList.add('jt-bub--free');
    bub.style.width = w + 'px';
    bub.style.top = pos.top + 'px';
    bub.style.left = clamp(pos.right - w, 12, vw - 12 - w) + 'px';
    if (pos.fit) {
      var sizes = [12.5, 12, 11.5, 11];
      for (var i = 0; i < sizes.length; i++) {
        bub.style.fontSize = sizes[i] + 'px';
        if (bub.offsetHeight <= pos.fit) { break; }
      }
    }
  }

  /* ------------------------------------------ 첫 화면: 주문서 쓰기 안내 */
  var land = { el: null, timer: 0, count: 0 };

  function landingVisible() {
    return document.body.classList.contains('home-landing') &&
      (document.body.getAttribute('data-tab') || 'order') === 'order';
  }

  function hideLandingGuide() {
    if (land.el) { land.el.remove(); land.el = null; }
    clearPaws();
  }

  function showLandingGuide() {
    if (!landingVisible() || guide.on || hidden) { return; }
    var btn = document.getElementById('hlOrder');
    if (!btn) { return; }
    var r = btn.getBoundingClientRect();
    if (r.bottom < 90 || r.top > window.innerHeight - 90) { return; }
    hideLandingGuide();
    sprites.forEach(function (s) { s.el.classList.remove('show'); });
    var p = makePointer('jjeo', 'happy',
      '가격이랑 일정은 <b>주문서에서 1분</b>이면 바로 나와요!<br>먼저 쓰고 카톡 주세요!', 'above');
    p.classList.add('jt-point--land');
    // 캐릭터는 주문서 버튼 오른쪽 끝에 서서 말풍선으로 그 버튼을 알려 줍니다
    var left = clamp(r.right - 50, 8, window.innerWidth - 56);
    p.style.left = left + 'px';
    p.style.top = (r.top + r.height / 2 - 25) + 'px';
    land.el = p;
    layoutLandingBubble();
    runIn(p);
    land.count++;
    clearTimeout(land.timer);
    land.timer = setTimeout(function () {
      hideLandingGuide();
      if (land.count < 3 && landingVisible()) {
        setTimeout(showLandingGuide, 14000);
      }
    }, 9000);
  }

  /* 말풍선은 버튼 글자를 가리지 않게 '버튼 목록 바로 위 빈 자리'에 오른쪽 정렬로 놓습니다.
     위로는 제목 글자에, 아래로는 버튼 카드 윗변에만 닿고, 글자에는 닿지 않습니다. */
  function layoutLandingBubble() {
    if (!land.el) { return; }
    var btn = document.getElementById('hlOrder');
    if (!btn) { return; }
    var bub = land.el.querySelector('.jt-bub');
    if (!bub) { return; }
    var r = btn.getBoundingClientRect();
    var vw = window.innerWidth;
    var w = Math.min(340, vw - 40);
    bub.style.width = w + 'px';

    var list = btn.parentNode;
    var listTop = (list && list.getBoundingClientRect)
      ? list.getBoundingClientRect().top : r.top - 82;
    var lineEl = document.querySelector('.hl-line');
    var lineBottom = lineEl ? lineEl.getBoundingClientRect().bottom : listTop - 60;

    var bottom = listTop + 6;             // 버튼 카드 윗변만 살짝 덮기
    var sizes = [12.5, 12, 11.5, 11];
    var h = 0;
    for (var i = 0; i < sizes.length; i++) {
      bub.style.fontSize = sizes[i] + 'px';
      h = bub.offsetHeight;
      if (bottom - h >= lineBottom + 2) { break; }
    }
    bub.style.top = Math.max(lineBottom + 2, bottom - h) + 'px';
    bub.style.left = Math.max(12, r.right - w) + 'px';
  }

  /* 오프닝이 화면을 덮고 있는 동안에는 뛰어 들어오지 않고, 오프닝과 금빛 여운이 끝난 뒤에 등장합니다 */
  function veilVisible(id) {
    var el = document.getElementById(id);
    if (!el) { return false; }
    var cs = getComputedStyle(el);
    return cs.display !== 'none' && cs.visibility !== 'hidden' && Number(cs.opacity || 1) > 0.02;
  }

  function introVisible() {
    return veilVisible('jjupIntro') || veilVisible('jiAfterglow');
  }

  function guideAfterIntro(n) {
    if (introVisible() && n < 40) {
      setTimeout(function () { guideAfterIntro(n + 1); }, 160);
      return;
    }
    showLandingGuide();
  }

  function watchLanding() {
    setTimeout(function () { guideAfterIntro(0); }, 1200);
    var lastY = window.pageYOffset;
    window.addEventListener('scroll', function () {
      if (!land.el) { return; }
      if (Math.abs(window.pageYOffset - lastY) > 60) { hideLandingGuide(); }
      else { layoutLandingBubble(); }
    }, { passive: true });
    window.addEventListener('resize', layoutLandingBubble);
    ['hlOrder', 'hlXmas', 'hlPhoto', 'hlDesigns', 'hlFaq', 'hlMore'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.addEventListener('click', hideLandingGuide); }
    });
    document.querySelectorAll('.tab').forEach(function (t) {
      t.addEventListener('click', hideLandingGuide);
    });
  }

  /* ------------------------------------------------------------------ 설치 */
  function install() {
    buildPlay();
    buildTab();
    buildOrderLine();
    buildStep3Note();
    syncStep3Note();

    if (!document.getElementById('jtStage')) { buildStage(); syncCast(document.body.getAttribute('data-tab') || 'order'); }
    if (!document.getElementById('jtNap')) { buildNap(); }
    if (!document.querySelector('.jt-back')) { buildBack(); }
    watchWizard();
    watchLanding();

    // 다른 탭을 누르면 놀이터는 닫고, 대사 갈래도 바꿔요
    document.querySelectorAll('.tab').forEach(function (t) {
      if (t.getAttribute('data-tab') === 'play') { return; }
      t.addEventListener('click', function () {
        var play = document.getElementById('panel-play');
        if (play) { play.classList.remove('is-active'); }
        hideCopyGuide();
        clearPoint();
        setTimeout(function () {
          var next = document.body.getAttribute('data-tab') || 'order';
          if (next !== activeTab) { batonPass(activeTab, next); }
          activeTab = next;
          if (next === 'order') {
            var c = stepChar(wizStep());
            orderChar = c; CAST.order = [c]; LEAD.order = c; TALK.order = ORDER_TALK[c];
          }
          if (next === 'faq') { setTimeout(faqGuide, 1900); }
          if (next === 'order' && landingVisible()) { setTimeout(showLandingGuide, 1200); }
        }, 80);
      });
    });

    // 주문서 1단계 안내는 한 번만
    setTimeout(function () {
      if (wizStep() === 1) { guideStep1(); }
    }, 2600);
    ['hlOrder', 'hlXmas'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { el.addEventListener('click', function () { setTimeout(guideStep1, 1100); }); }
    });

    // 화면을 돌리거나 창 크기가 바뀌면 캐릭터가 화면 밖으로 나가지 않게 다시 잡습니다
    window.addEventListener('resize', function () {
      var b = bounds();
      sprites.forEach(function (s) {
        s.x = clamp(s.x, 12, window.innerWidth - 52);
        s.y = clamp(s.y, b.top, b.bottom);
        s.tx = s.x; s.ty = s.y;
        if (s.el.classList.contains('show')) { clampBubIn(s); }
      });
    });
    // 스크롤하면 지금 보이는 쪽으로 금방 옮겨 갑니다
    window.addEventListener('scroll', function () {
      var now = Date.now();
      if (now - roam.scrollAt < 500) { return; }
      roam.scrollAt = now;
      roam.zones = [];
      sprites.forEach(function (s) {
        if (s.hold && Date.now() < s.hold) { return; }
        if (s.wait > 900) { s.wait = 300; }
      });
    }, { passive: true });
  }

  function guideStep1() {
    if (wizStep() !== 1) { return; }
    var tile = document.querySelector('#wiz .wstep.on [data-wdesign]');
    var grid = document.getElementById('wGrid');
    var target = tile || grid;
    if (!target) { return; }
    var b = target.getBoundingClientRect();
    /* 캐릭터는 첫 디자인 사진 오른쪽 웃자락에 서고, 말풍선은 캐릭터 발밑 사진 위로 내려
       칩 줄이나 사진 설명 글자를 가리지 않습니다. */
    pointAt(target, 'jjeo', 'happy', '여기서 케이크 사진부터 골라 보세요!', {
      left: clamp(b.right - 62, 8, window.innerWidth - 62),
      top: b.top + 6
    });
    var tip = document.querySelector('.jt-point--tip');
    if (tip) { tip.classList.add('jt-below'); }
  }

  function faqGuide() {
    if (document.body.getAttribute('data-tab') !== 'faq') { return; }
    var box = document.getElementById('faqSearch');
    if (!box) { return; }
    var b = box.getBoundingClientRect();
    /* 캐릭터는 검색창 오른끝 빈 자리에 서고, 말풍선은 제목 오른쪽 빈 자리에 놓습니다.
       (제목과 설명 글자를 한 글자도 가리지 않습니다) */
    var title = document.querySelector('#panel-faq .panel-title');
    var t = title ? title.getBoundingClientRect() : null;
    pointAt(box, 'cherry', 'happy', '궁금한 건 여기서 검색해 보세요!', {
      left: clamp(b.right - 46, 8, window.innerWidth - 62),
      top: b.top - 12,
      bub: t ? { top: t.top - 4, right: t.right, w: 170, fit: 34 } : null
    });
  }

  /* 주문서 6단계: 복사 버튼 바로 위에 체리본 한마디 */
  function buildOrderLine() {
    if (document.querySelector('.jt-orderline')) { return; }
    var host = document.querySelector('#wiz [data-wstep="6"] .wbtns');
    var wrap = document.createElement('div');
    wrap.innerHTML = orderLineHTML();
    var line = wrap.firstChild;
    if (host) {
      host.insertBefore(line, host.firstChild);
      return;
    }
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && copyBtn.parentNode) {
      copyBtn.parentNode.insertBefore(line, copyBtn);
    }
  }

  /* --------------------------------------------------------- 쩌쩌비네 탭 */
  var ME = [
    { char: 'jjeo', name: '쩌쩌비', role: '아빠, 케이크 대장', kind: 'happy',
      line: '나는 JJUP 글씨가 담긴 체리를 쓰고 있는 쩌쩌비야! 내 이름은 쩝쩝박사의 쩝쩝을 본따서 지었어. 케이크가 완성되는 순간부터 너를 기다리고 있어.',
      tags: ['JJUP 체리', '새벽 픽업', '인사 담당'] },
    { char: 'mom', name: '바쏘아', role: '엄마, 포장 담당', kind: 'happy',
      line: '나는 하얀 크림을 감싸고 리본을 멘 바쏘아야. 내 이름은 쩝쩝박사케이크의 박사에서 나왔어. 케이크를 예쁘게 포장해서 보내는 게 내 일이야!',
      tags: ['크림', '리본', '포장'] },
    { char: 'cherry', name: '체리본', role: '막내, 응원 담당', kind: 'happy',
      line: '나는 로고 위 체리랑 매장 왕리본이 합쳐져서 태어난 체리본이야! 제일 어리지만 인사는 제일 잘해.',
      tags: ['체리', '왕리본', '막내'] }
  ];

  /* 상표 및 저작권 안내 (문구는 그대로 씁니다) */
  var NOTICE = '쩝쩝박사케이크 로고(JJUP)는 특허청 상표등록(제40-2601889호)된 공식 브랜드이며, ' +
    '공식 캐릭터 쩌쩌비, 바쏘아, 체리본은 저작권 보호 및 권리 등록 대상입니다. ' +
    '무단 도용과 복제, 상업적 사용을 금합니다.';

  function playHTML() {
    var cards = ME.map(function (m, i) {
      return '<article class="jt-me">' +
        '<div class="jt-me-fig d' + (i + 1) + '">' + img(m.char, m.kind, 'jt-walk') + '</div>' +
        '<div class="jt-me-body">' +
          '<div class="jt-me-top"><b>' + m.name + '</b><span>' + m.role + '</span></div>' +
          '<p class="jt-me-line">' + m.line + '</p>' +
          '<div class="jt-tags">' + m.tags.map(function (t) { return '<span>#' + t + '</span>'; }).join('') + '</div>' +
        '</div>' +
        '</article>';
    }).join('');
    return '<section class="panel" id="panel-play" aria-label="쩌쩌비네 놀이터">' +
      '<div class="panel-head">' +
        '<h2 class="panel-title">쩌쩌비네</h2>' +
        '<p class="panel-sub">케이크를 만드는 우리 가족을 소개할게요.</p>' +
      '</div>' +
      '<section class="jt-card jt-meet" aria-label="쩌쩌비 가족 자기소개">' +
        '<div class="jt-head">' +
          '<span class="jt-kicker">자기소개</span>' +
          '<h3 class="jt-title">우리는 케이크 가족이에요</h3>' +
          '<p class="jt-sub">이름에 담긴 이야기도 들려줄게요</p>' +
        '</div>' + cards +
      '</section>' +
      toonHTML() +
      '<p class="jt-notice">' + NOTICE + '</p>' +
      '</section>';
  }

  function buildPlay() {
    if (document.getElementById('panel-play')) { return; }
    var host = document.querySelector('main') || document.body;
    var tmp = document.createElement('div');
    tmp.innerHTML = playHTML();
    var sec = tmp.firstChild;
    host.appendChild(sec);
  }

  function buildTab() {
    if (document.querySelector('.tab[data-tab="play"]')) { return; }
    var bar = document.querySelector('.tabbar-inner');
    if (!bar) { return; }
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'tab'; b.setAttribute('data-tab', 'play');
    b.setAttribute('aria-selected', 'false');
    b.innerHTML = '<span class="ico" aria-hidden="true">🍒</span><span>쩌쩌비네</span>';
    bar.appendChild(b);
    document.body.classList.add('jt-six-tabs');
    b.addEventListener('click', function () { goPlay(); });
  }

  function goPlay() {
    document.querySelectorAll('.tab').forEach(function (t) {
      var on = t.getAttribute('data-tab') === 'play';
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    document.querySelectorAll('.panel').forEach(function (p) {
      p.classList.toggle('is-active', p.id === 'panel-play');
    });
    document.body.setAttribute('data-tab', 'play');
    hideCopyGuide();
    clearPoint();
    if (activeTab !== 'play') { batonPass(activeTab, 'play'); }
    activeTab = 'play';
    syncBack();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(install, 400); });
  } else {
    setTimeout(install, 400);
  }
})();
