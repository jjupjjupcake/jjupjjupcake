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

  /* 표정별로 눈과 입을 다시 그리지 않습니다. 사장님이 준 원본 얼굴 그대로 씁니다. */
  function img(char, kind, cls) {
    return '<img src="' + BASE + char + '-orig.png" alt="' + NAME[char] + '" class="' + (cls || '') + '">';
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

  /* ---------------------------------- 짚거나 누른 자리에 맞춰 하는 설명 */
  /* 화면을 짚으면 그 자리로 총총 걸어가서 그 항목에 맞는 말을 합니다.
     앞쪽에 둔 항목이 먼저 걸리고, 목록에 없는 자리는 아래 ZONE_DETAIL 구역 설명으로 넘어갑니다.
     가운뎃점과 우는 얼굴 글자는 쓰지 않습니다. */
  var TOUCH_TALK = [
    /* 첫 화면 */
    { sel: '#hlXmas', kind: 'warn', nav: 1750, after: '#wiz .wstep.on .wtitle',
      say: '크리스마스 예약이에요! 12월 24일이랑 25일 픽업은 일찍 마감되니 날짜부터 서둘러 주세요!' },
    { sel: '#hlOrder', kind: 'happy', nav: 1750, after: '#wiz .wstep.on .wtitle',
      say: '케이크 주문서예요! 사진, 케이크 종류, 크기와 맛, 픽업 시간, 문구 다섯 가지만 고르면 끝나요!' },
    { sel: '#hlPhoto', kind: 'happy', nav: 1750, after: '#panel-design .panel-title',
      say: '갖고 계신 사진을 올리면 케이크 위에 어떻게 올지 먼저 그려 볼 수 있어요!' },
    { sel: '#hlDesigns, #hlMore', kind: 'happy', nav: 1750, after: '#galleryFolders',
      say: '지금까지 만든 케이크를 종류별로 모아 놨어요! 마음에 드는 사진을 찾아 두세요!' },
    { sel: '#hlFaq', kind: 'happy', nav: 1750, after: '#faqSearch',
      say: '픽업, 보관, 주문 방법처럼 자주 물어보신 건 여기서 바로 찾을 수 있어요!' },
    { sel: '#hlPhotos a', kind: 'happy', nav: 1200, after: '#galleryFolders',
      say: '요즘 만든 케이크들이에요! 사진을 누르면 그 디자인만 모아 보여 드려요!' },
    { sel: '#hlReplayIntro', kind: 'happy',
      say: '오프닝 리본을 다시 보고 싶을 때 눌러 주세요!' },
    { sel: '.hl-lang summary', kind: 'happy',
      say: '다른 언어로도 볼 수 있어요! 필요한 언어를 골라 주세요!' },
    { sel: '.hl-info p', kind: 'happy', say: function (el) {
      var b = el.querySelector('b');
      var k = b ? (b.textContent || '') : '';
      if (k.indexOf('상담') > -1) { return '상담은 카카오톡 채널로 매일 오전 10시부터 밤 8시까지 해요!'; }
      if (k.indexOf('픽업') > -1) { return '24시간 비대면 무인 픽업이라 새벽에도 꺼내 갈 수 있어요! 최소 이틀 전에 예약해 주세요!'; }
      if (k.indexOf('매장') > -1) { return '매장은 대구 달서구 두류동 밤골길 8, 1층이에요! 길찾기를 누르면 지도가 열려요!'; }
      return '카카오톡이 없으시면 네이버 톡톡으로도 상담할 수 있어요!';
    } },

    /* 아래 탭 */
    { sel: '.tabbar .tab', kind: 'happy', nav: 1750, after: '.panel.is-active .panel-title', say: function (el) {
      var k = el.getAttribute('data-tab');
      if (k === 'design') { return '내 사진을 올려 케이크에 어떻게 올지 미리 보는 곳이에요!'; }
      if (k === 'faq') { return '궁금한 점은 여기서 검색하거나 분류로 찾아보세요!'; }
      if (k === 'menu') { return '대표 메뉴와 시작 금액, 매장 안내가 한 번에 있어요!'; }
      if (k === 'gallery') { return '지난 케이크를 종류별로 모아 봤어요! 폴더를 눌러 보세요!'; }
      if (k === 'play') { return '우리 가족 소개와 무인 픽업 만화가 있어요!'; }
      return '주문서 쓰기예요! 사진부터 고르면 예상 금액이 바로 나와요!';
    } },

    /* 주문서 1단계: 사진 고르기 */
    { sel: '#wCats button', kind: 'happy',
      say: '디자인 종류를 누르면 그 종류 사진만 모아 보여 드려요!' },
    { sel: '#wGrid [data-wdesign]', kind: 'happy',
      say: '이 사진으로 시작할게요! 사진을 정해야 다음으로 넘어갈 수 있어요!' },
    { sel: '#wPick, #wFile', kind: 'happy',
      say: '올리신 사진은 사진 링크로 바뀌어 주문서에 들어가요! 2MB까지 올라가요!' },
    { sel: '#wPickedChg', kind: 'happy',
      say: '다른 사진으로 바꾸고 싶을 때 누르세요!' },

    /* 주문서 2단계: 케이크 종류 */
    { sel: '.wkind', kind: 'happy', say: function (el) {
      var k = el.getAttribute('data-wkind');
      if (k === 'photo') { return '보내주신 사진을 그대로 인쇄하는 포토케이크예요! 1호 55,000원부터고 미니도 있어요!'; }
      if (k === 'flame') { return '불이 타면 사진이 나타나는 케이크예요! 1호 65,000원부터고 미니는 없어요!'; }
      if (k === 'letter') { return '크림으로 글씨와 그림을 직접 그리는 케이크예요! 1호 50,000원부터예요!'; }
      if (k === 'xmas') { return '12월에만 파는 크리스마스 라인업 다섯 가지예요! 46,000원부터예요!'; }
      if (k === 'ice') { return '무설탕 얼음과 소주를 담은 케이크예요! 85,000원부터고 환갑이나 칠순에 많이 찾아요!'; }
      return '마음에 드는 케이크 종류를 골라 주세요!';
    } },

    /* 주문서 3단계: 크기와 맛, 불꽃 포토 */
    { sel: '#wSizes button', kind: 'happy',
      say: '사이즈는 미니 1~2인, 1호 2~4인, 2호 5~7인, 3호 8~10인에 맞춰 고르시면 돼요!' },
    { sel: '#wSheetChips button', kind: 'happy',
      say: '시트 맛은 바닐라와 초코 두 가지예요! 초코는 3,000원이 더해져요!' },
    { sel: '#wFill button', kind: 'happy',
      say: '필링은 크림 속에 들어가는 맛이에요! 생딸기를 고르면 10,000원이 더해지고 다른 필링은 꺼져요!' },
    { sel: '#wStrawLookChips button', kind: 'happy',
      say: '딸기가 겉으로 보이게 하면 투명 띠지를 둘러서 옆면 디자인은 넣을 수 없어요!' },
    { sel: '#wPaperChips button', kind: 'happy',
      say: '윗면에 얹는 타는 종이예요! 민무늬는 그대로, 손글씨나 달력은 1,000원이 더해져요!' },
    { sel: '#wFlameText', kind: 'happy',
      say: '타는 종이 위 글씨는 얇은 펜으로 직접 써 드려요! 두꺼운 글씨나 사진 인쇄는 어려워요!' },
    { sel: '#wFlameDate', kind: 'happy',
      say: '달력에 표시할 날짜예요! 12월 25일이면 12월 25일을 고르시면 돼요!' },
    { sel: '#wFrontChips button', kind: 'happy',
      say: '앞면에 사진을 한 장 더 넣고 싶을 때만 고르세요! 3,000원이 더해져요!' },
    { sel: '#wFrontCoverChips button', kind: 'happy',
      say: '앞면 사진도 타는 종이로 덮으면 불이 탄 뒤에 사진이 나타나요! 1,000원이 더해져요!' },
    { sel: '#wTopperChips button', kind: 'happy',
      say: '불이 다 탄 뒤 앞면에 세우는 토퍼예요! 메리 크리스마스는 매장에서 준비해 드려요!' },
    { sel: '#wPlateMsgField, #wPlateMsg', kind: 'happy',
      say: '바닥판 문구예요! 비워 두면 윗면 문구를 그대로 써 드려요!' },
    { sel: '#wPlate', kind: 'happy',
      say: '더 큰 판으로 바꾸면 글자를 두 줄로 더 많이 넣을 수 있어요! 1,000원이 더해져요!' },
    { sel: '[data-deco]', kind: 'happy', say: function (el) {
      var k = el.getAttribute('data-deco');
      if (k === 'daisy') { return '데이지는 송이당 500원이에요! 원하는 송이 수를 적어 주세요!'; }
      if (k === 'rose') { return '장미는 송이당 1,000원이에요! 원하는 송이 수를 적어 주세요!'; }
      if (k === 'parts') { return '파츠는 개당 1,000원부터예요! 크기와 무게에 따라 상담에서 금액이 정해져요!'; }
      return '리본은 개당 1,000원이에요! 원하는 개수를 적어 주세요!';
    } },
    { sel: '#wBody, #wColor', kind: 'happy',
      say: '바탕색과 테두리 색이에요! 두 색까지는 기본이고 세 가지부터 1컬러당 1,000원이 더해져요!' },

    /* 주문서 4단계: 픽업 날짜와 시간 */
    { sel: '#wQuick button', kind: 'happy',
      say: '빠른 선택이에요! 급행은 전날 10,000원, 당일 30,000원이 더해져요!' },
    { sel: '#wDate', kind: 'happy',
      say: '픽업 날짜예요! 최소 이틀 전 예약이 원칙이에요!' },
    { sel: '#wTime', kind: 'happy',
      say: '픽업 시간은 30분 단위로 00시부터 23시 30분까지 고를 수 있어요!' },

    /* 주문서 5단계: 문구와 연락처 */
    { sel: '#wPhraseTabs button', kind: 'happy',
      say: '상황을 누르면 그 자리에 맞는 문구를 골라 드려요!' },
    { sel: '#wPhrases button', kind: 'happy',
      say: '문구를 누르면 케이크 문구 칸에 바로 들어가요!' },
    { sel: '#wMsg', kind: 'happy',
      say: '케이크에 넣을 문구예요! 1호는 17자까지 들어가고 하트도 한 글자로 세요!' },
    { sel: '[data-wcandle]', kind: 'happy',
      say: '초는 미리 사 두셔야 해요! 무인매장이라 현장 구매와 당일 구매는 안 돼요!' },
    { sel: '#wCandleNo', kind: 'happy',
      say: '초 번호를 적어 주세요! 초 목록은 네이버 블로그에서 볼 수 있어요!' },
    { sel: '#wName', kind: 'happy',
      say: '성함은 픽업 안내에 쓰여요! 두 글자 이상 적어 주세요!' },
    { sel: '#wPhone', kind: 'happy',
      say: '연락처예요! 숫자만 적으시면 하이픈은 자동으로 지워져요!' },
    { sel: '#wExtra', kind: 'happy',
      say: '크림 색이나 꽃 개수처럼 세세한 요청은 여기에 적어 주세요!' },

    /* 주문서 6단계와 아래 단추 */
    { sel: '#wNext, #wPrev', kind: 'happy', nav: 1300, after: '#wiz .wstep.on .wtitle',
      say: '단계를 옮겼어요! 고른 내용은 그대로 남아 있어요!' },
    { sel: '#wCopyStep', kind: 'happy',
      say: '1단계예요! 주문서 글자를 복사한 뒤 카톡방에 붙여넣어 주세요!' },
    { sel: '#wOpenKakao', kind: 'happy',
      say: '2단계예요! 열린 카톡방에 복사한 주문서를 붙여넣어 주세요!' },
    { sel: '#wReset', kind: 'warn',
      say: '처음부터 다시 쓰고 싶을 때만 누르세요! 지금 쓴 내용은 지워져요!' },

    /* 메뉴와 가격 */
    { sel: '.menu-item summary', kind: 'happy', say: function (el) {
      var b = el.querySelector('.menu-row-t b');
      var em = el.querySelector('.menu-row-t em');
      var n = b ? (b.textContent || '').trim() : '';
      var p = em ? (em.textContent || '').trim() : '';
      if (!n) { return '메뉴를 누르면 자세한 설명이 펼쳐져요!'; }
      return n + '는 ' + (p || '상담에서 정해져요') + '! 눌러서 자세히 볼 수 있어요!';
    } },
    { sel: '.menu-pick', kind: 'happy',
      say: '이 메뉴로 주문서를 시작할게요! 사진은 카톡으로 따로 보내 주세요!' },
    { sel: '#strawReview', kind: 'happy',
      say: '생딸기 케이크 실제 사진이에요! 크림이 꽉 차서 맛있어요!' },
    { sel: '.size-table', kind: 'happy',
      say: '사이즈와 시작 금액이에요! 1호는 2~4인, 2호는 5~7인에 맞아요!' },
    { sel: '#classVisit', kind: 'happy',
      say: '어린이집이나 유치원 출강도 해요! 견적은 카카오톡으로 상담해 주세요!' },
    { sel: '.photo-strip', kind: 'happy',
      say: '지금 만들고 있는 케이크 사진이에요!' },

    /* 궁금한 점 */
    { sel: '#faqCats button', kind: 'happy',
      say: '분류를 누르면 그 종류 질문만 모아 보여 드려요!' },
    { sel: '#faqSearch', kind: 'happy',
      say: '찾는 말을 넣으면 바로 답을 찾아 드려요!' },
    { sel: '#faqCard summary', kind: 'happy',
      say: '질문을 누르면 답이 펼쳐져요!' },

    /* 디자인 모아보기 */
    { sel: '#galleryFolders button', kind: 'happy',
      say: '폴더를 누르면 그 디자인만 모아 보여 드려요!' },
    { sel: '#galleryView figure, #galleryView img', kind: 'happy',
      say: '사진을 누르면 크게 볼 수 있어요!' },

    /* 브랜드 이야기와 쩌쩌비네 */
    { sel: '#brandStory', kind: 'happy',
      say: '케이크보다 오래 남는 마음으로 만든다는 이야기예요!' },
    { sel: '.jt-me', kind: 'happy', say: function (el) {
      var b = el.querySelector('.jt-me-top b');
      var n = b ? (b.textContent || '').trim() : '';
      if (n === '바쏘아') { return '내 이름은 쩝쩝박사케이크의 박사에서 나왔어! 포장은 내가 예쁘게 해 줄게!'; }
      if (n === '체리본') { return '나는 체리랑 매장 왕리본이 합쳐져서 태어났어! 인사는 내가 제일 잘해!'; }
      return '나는 JJUP 체리를 쓰고 있는 쩌쩌비야! 케이크는 내가 제일 잘 알아!';
    } },
    { sel: '.jt-card:not(.jt-meet)', kind: 'happy',
      say: '무인 픽업 방법을 만화로 그렸어요! 새벽에도 문 앞 비번으로 꺼내 갈 수 있어요!' },
    { sel: '.jt-notice', kind: 'warn',
      say: '우리 로고와 캐릭터는 상표랑 저작권으로 지켜지고 있어요!' }
  ];

  /* 목록에 없는 자리를 짚었을 때 그 구역에 맞춰 하는 말 */
  var ZONE_DETAIL = {
    hero: '여기는 쩝쩝박사케이크 첫 화면이에요! 원하는 곳을 눌러 보세요!',
    xmas: '크리스마스 라인업이에요! 12월 24일과 25일 픽업은 일찍 마감돼요!',
    order: '주문서는 다섯 가지만 고르면 끝나요! 사진부터 골라 보세요!',
    photo: '갖고 계신 사진으로 케이크 위에 어떻게 올지 먼저 볼 수 있어요!',
    photos: '요즘 만든 케이크 사진이에요! 누르면 그 디자인으로 주문서가 열려요!',
    links: '디자인 모아보기와 궁금한 점으로 바로 갈 수 있어요!',
    info: '상담과 픽업, 매장 위치를 한 번에 볼 수 있어요!',
    step: '지금 단계에서 고르는 대로 예상 금액이 바로 바뀌어요!',
    menu: '대표 메뉴와 시작 금액이에요! 눌러서 자세히 볼 수 있어요!',
    review: '생딸기 케이크 실제 사진과 후기예요!',
    visit: '어린이집이나 기관 출강 안내예요! 견적은 카톡으로 상담해 주세요!',
    brand: '쩝쩝박사케이크가 케이크를 만드는 이야기예요!',
    faq: '자주 물어보신 질문을 모았어요! 검색해서 찾아보세요!',
    search: '찾는 말을 넣으면 바로 답을 찾아 드려요!',
    gallery: '지난 케이크를 종류별로 모았어요! 폴더를 눌러 보세요!',
    design: '내 사진으로 케이크를 미리 그려 보는 곳이에요!',
    meet: '케이크를 만드는 우리 가족 소개예요!',
    webtoon: '무인 픽업 방법을 만화로 그렸어요!',
    notice: '우리 로고와 캐릭터는 상표랑 저작권으로 지켜지고 있어요!'
  };

  var roam = { zones: [], zoneAt: 0, avoid: { at: 0, hard: [], soft: [], tight: [], never: [] }, scrollAt: 0, frames: 0, fr: 0, calm: null, nap: null,
    peeks: [], peekAt: 0, texts: [], textAt: 0, force: '', actCount: { peek: 0, floor: 0, clear: 0 } };
  var HARD_SEL = 'a,button,input,textarea,select,summary,[role="button"],.tab,.jt-point,.jt-ring,.jt-shout,.jt-back,.jt-nap,.hl-line';
  var SOFT_SEL = 'p,h1,h2,h3,h4,li,.hl-line,.wtitle,.panel-title,.jt-title,.jt-say,.jt-me-line';
  var SW = 48;                      /* 캐릭터 가로 폭 (toon.css .jt-sprite) */

  /* 캐릭터는 화면 위를 아장아장 걸어 다닙니다.
     손님이 버튼이나 항목을 누르면 그 자리로 총총 걸어가 그 항목을 설명합니다. */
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
      el.innerHTML = '<img src="' + BASE + c + '-orig.png" alt="">' + '<div class="jt-bub"></div>';
      stage.appendChild(el);
      var x0 = clamp(20 + i * (vw - 110) / 3, 12, vw - SW - 10);
      var y0 = clamp(b.top + 24 + i * 44, b.top, b.bottom);
      sprites.push({
        el: el, imgEl: el.querySelector('img'), bub: el.querySelector('.jt-bub'),
        char: c, x: x0, y: y0, tx: x0, ty: y0, wait: 500 * i, hold: 0, flip: 1, lane: i,
        zone: '', ti: 0, sp: 1, bh: 52, calmWait: 1800 + i * 1100, shown: false
      });
      el.style.display = 'none';
    });
    requestAnimationFrame(step);
    /* 검수용: 주소에 roamtest=1을 붙였을 때만 열리는 작은 창 */
    if (/[?&]roamtest=1(\b|&|$)/.test(location.search)) {
      window.__jtRoam = {
        sprites: sprites, bounds: bounds, zoneSpots: zoneSpots, roam: roam,
        pickPoint: pickPoint, calmMode: calmMode, calmBand: calmBand, applyCast: applyCast,
        peekSpots: peekSpots, floorY: floorY, textSpots: textSpots,
        /* 검수용: 연출을 하나로 고정하고, 뽑히는 빈도를 세어 봅니다 */
        forceAct: function (name) {
          roam.force = name || '';
          sprites.forEach(function (s) { resetAct(s); s.wait = 0; s.tx = s.x; s.ty = s.y; });
        },
        simActs: function (n) {
          var before = roam.force, out = { peek: 0, floor: 0, clear: 0 }, prev = '', fake = { act: '', x: 0, y: 0 }, a;
          roam.force = '';
          for (var i = 0; i < n; i++) {
            fake.act = prev;
            a = pickAct(fake);
            if (a === 'peek' || a === 'floor' || a === 'clear') { out[a]++; }
            prev = a;
          }
          roam.force = before;
          return out;
        },
        walkState: function () {
          return sprites.map(function (s) {
            var vb = visBox(s, 0);
            return { char: s.char, x: Math.round(s.x), y: Math.round(s.y), tx: Math.round(s.tx),
              ty: Math.round(s.ty), wait: Math.round(s.wait), sp: Math.round(s.sp * 100) / 100,
              display: s.el.style.display, shown: s.shown, act: s.act, phase: s.actPhase,
              op: s.el.style.opacity, clip: s.el.style.clipPath,
              vis: { l: Math.round(vb.l), t: Math.round(vb.t), w: Math.round(vb.w), h: Math.round(vb.h) } };
          });
        }
      };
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
    var hard = [], soft = [], tight = [], never = [];
    collectRects(HARD_SEL, 8, hard);
    collectRects(SOFT_SEL, 2, soft);
    collectRects(HARD_SEL, 0, tight);
    /* 캐릭터가 절대 서면 안 되는 자리: 꾸기 단추, 뒤로 가기, 탭바, 공유 단추 */
    collectRects('.jt-nap, .jt-back, .tabbar, .wiz-nav, #hlShare', 6, never);
    roam.avoid = { at: now, hard: hard, soft: soft, tight: tight, never: never };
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
    return softCostIn(x, y, 48, 48);
  }

  function softCostIn(x, y, w, h) {
    var sum = 0, rects = roam.avoid.soft;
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

  function spriteH(s) { return (s && s.bh) || 52; }

  /* 주문서를 쓰는 동안(390px 모바일 1~6단계)에는 캐릭터가 몸을 사립니다 */
  function calmMode() {
    if (window.innerWidth > 480) { return false; }
    if (document.body.getAttribute('data-tab') !== 'order') { return false; }
    if (document.body.classList.contains('home-landing')) { return false; }
    var n = wizStep();
    return n >= 1 && n <= 6;
  }

  /* 주문서 맨 위의 빈 자리: 머리말 바로 아래 띠.
     머리말이 거의 올라가 버리면 여백이 없다고 보고 화면에서 비킵니다. */
  function calmBand() {
    var hero = document.querySelector('.hero');
    var hb = hero ? hero.getBoundingClientRect().bottom : 0;
    if (hb < 40) { return { top: 0, bottom: 0, h: -1 }; }
    var top = hb + 4;
    return { top: top, bottom: top + 64, h: 64 };
  }

  /* 그 띠 안에서 버튼과 글자를 가장 덜 덮는 자리 */
  function calmSpotFor(s) {
    var band = calmBand();
    if (band.h < 30) { return null; }
    var h = spriteH(s), vw = window.innerWidth;
    var y = band.top;
    var best = null, bestCost = 1e9;
    for (var x = 8; x <= vw - SW - 8; x += 6) {
      if (hitBox(x, y, SW, h, roam.avoid.hard)) { continue; }
      if (y + h > window.innerHeight - 8) { continue; }
      var c = softCostIn(x, y, SW, h);
      if (c < bestCost) { bestCost = c; best = x; }
      if (c <= 0) { break; }
    }
    if (best == null || bestCost > 0.45) { return null; }
    return { x: best, y: y };
  }

  /* 자리마다 쉬는 시간과 걷는 속도를 다르게 해 기계적으로 보이지 않게 합니다 */
  function restMs() {
    var r = Math.random();
    if (r < 0.26) { return 320 + Math.random() * 520; }
    if (r < 0.82) { return 1000 + Math.random() * 2000; }
    return 2700 + Math.random() * 2800;
  }

  function speedFor() { return 0.72 + Math.random() * 1.0; }

  /* ================= 세 가지 산책을 섞습니다 =================
     1번 바닥 라인 걷기, 2번 카드 모서리 빼꼼, 3번 글씨 위 반투명 산책.
     2번이 가장 자주 나오고, 빈도와 순서는 매번 불규칙하게 뽑습니다. */
  var ACT_W = { peek: 62, floor: 21, clear: 17 };
  var CLEAR_OP = 0.32;         /* 3번: 글씨 위에서 이만큼 비칩니다 */
  var NEAR_OP = 0.6;           /* 글씨에 살짝 걸칠 때 */
  var PEEK_VIS = 26;           /* 모서리 위로 내미는 머리 높이 */

  /* 모서리를 내밀 카드와 구역. 주문서에서는 주문서 카드만 씁니다. */
  function peekSpots() {
    var now = Date.now();
    if (roam.peeks.length && now - roam.peekAt < 900) { return roam.peeks; }
    var calm = calmMode(), vw = window.innerWidth, vh = window.innerHeight, out = [], seen = {};
    var sel = calm ? '#wiz .wcard, #wiz .card, #wiz .panel'
      : '.card, .wcard, .real-card, .menu-item, .acc, .jt-card, .hl-btn, .hl-photos, .hl-info, section';
    var els = document.querySelectorAll(sel);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest && el.closest('#jtStage, #jtPaws, #jjupIntro, #jiAfterglow, .tabbar, .wiz-nav')) { continue; }
      var r = el.getBoundingClientRect();
      if (r.width < 150 || r.height < 50) { continue; }
      if (r.top < 96 || r.top > vh - 150 || r.right < 40 || r.left > vw - 40) { continue; }
      var key = Math.round(r.left) + ':' + Math.round(r.top) + ':' + Math.round(r.right);
      if (seen[key]) { continue; }
      seen[key] = 1;
      out.push({ l: r.left, t: r.top, r: r.right, b: r.bottom, el: el, area: r.width * r.height });
    }
    roam.peeks = out;
    roam.peekAt = now;
    return out;
  }

  /* 글씨가 있는 자리 (3번 반투명 산책이 지나갈 곳) */
  function textSpots() {
    var now = Date.now();
    if (roam.texts.length && now - roam.textAt < 1200) { return roam.texts; }
    refreshAvoid();
    var vh = window.innerHeight, out = [], rects = roam.avoid.soft;
    for (var i = 0; i < rects.length; i++) {
      var r = rects[i], w = r.r - r.l, h = r.b - r.t;
      if (w < 90 || h < 16 || h > 240) { continue; }
      if (r.t < 70 || r.b > vh - 70) { continue; }
      out.push(r);
    }
    roam.texts = out;
    roam.textAt = now;
    return out;
  }

  /* 1번: 화면 맨 아래 바닥 라인 (탭바나 주문서 단추 줄 바로 위) */
  function floorY(s) {
    var vh = window.innerHeight, h = spriteH(s), y = null;
    var nav = document.querySelector('.wiz-nav');
    var navR = nav ? nav.getBoundingClientRect() : null;
    var bar = document.querySelector('.tabbar');
    var barR = bar ? bar.getBoundingClientRect() : null;
    if (navR && navR.height > 0 && navR.top > 0 && navR.top < vh) { y = navR.top - h - 8; }
    else if (barR && barR.top > 0 && barR.top < vh) { y = barR.top - h - 8; }
    if (y == null) { return null; }
    if (y < bounds().top + 24) { return null; }
    return y;
  }

  /* 바닥 라인 위에서 다음에 디딜 자리 (누르는 단추와 토글은 꼭 비켜 갑니다) */
  function floorTargetX(s, y) {
    var vw = window.innerWidth, h = spriteH(s), best = null, fallback = null;
    var must = [], nice = [];
    collectRects('.jt-nap, .jt-back, .tabbar, .wiz-nav, #hlShare', 4, must);
    collectRects('button, input, textarea, select, summary, [role="button"], .tab', 6, nice);
    for (var i = 0; i < 30; i++) {
      var x = 12 + Math.random() * Math.max(1, vw - SW - 24);
      if (hitBox(x, y, SW, h, must)) { continue; }
      if (Math.abs(x - s.x) < 80) { continue; }
      if (hitBox(x, y, SW, h, nice)) {
        if (fallback == null) { fallback = x; }
        continue;
      }
      best = x;
      break;
    }
    return best != null ? best : fallback;
  }

  /* 2번: 카드나 구역의 모서리에서 고개만 빼꼼 (위 모서리와 옆 모서리) */
  function peekTop(s, sp, vw, vh) {
    var h = spriteH(s);
    var isLeft = Math.random() < 0.5;
    /* 카드 안쪽 모서리에 붙어야 잘린 선이 카드 흰 테두리와 맞아떨어집니다 */
    var x = clamp(isLeft ? sp.l + 3 + Math.random() * 10 : sp.r - SW - 3 - Math.random() * 10, 10, vw - SW - 10);
    /* 위쪽 여백이 넓으면 얼굴까지, 좁으면 얼굴 위까지만 내밉니다 */
    var bands = [42, 34, PEEK_VIS], vis = 0;
    for (var i = 0; i < bands.length; i++) {
      var b = bands[i], y = sp.t - b;
      if (y < 98 || y + h > vh - 56) { continue; }
      if (softCostIn(x, y, SW, b) > 0.06) { continue; }
      if (hitBox(x, y, SW, b, roam.avoid.tight)) { continue; }
      vis = b;
      break;
    }
    if (!vis) { return null; }
    return { x: x, y: sp.t - vis, vx: 0, vw: SW, vh: vis,
      clip: 'inset(0px 0px ' + Math.max(0, Math.round(h - vis)) + 'px 0px)',
      flip: isLeft ? 1 : -1, el: sp.el, spT: sp.t, spL: sp.l };
  }

  function peekSide(s, sp, vw, vh) {
    var h = spriteH(s), vis = Math.round(SW * 0.68);
    var y = sp.t + 14;
    if (y + h > vh - 56) { return null; }
    var isLeft = sp.l >= vw - sp.r;
    var x = isLeft ? sp.l - vis : sp.r - SW + vis;
    if (x < 2 || x + SW > vw - 2) { return null; }
    var sl = isLeft ? sp.l - vis : sp.r;
    if (softCostIn(sl, y, vis, h) > 0.06) { return null; }
    if (hitBox(sl, y, vis, h, roam.avoid.tight)) { return null; }
    return { x: x, y: y, vx: isLeft ? 0 : SW - vis, vw: vis, vh: h, flat: true,
      clip: isLeft ? 'inset(0px ' + (SW - vis) + 'px 0px 0px)' : 'inset(0px 0px 0px ' + (SW - vis) + 'px)',
      flip: isLeft ? 1 : -1, el: sp.el, spT: sp.t, spL: sp.l };
  }

  function startPeek(s, now) {
    refreshAvoid();
    var spots = peekSpots();
    if (!spots.length) { return false; }
    var vw = window.innerWidth, vh = window.innerHeight;
    var best = null, bestCost = 1e9, tries = Math.min(12, spots.length * 2);
    for (var i = 0; i < tries; i++) {
      var sp = spots[(Math.random() * spots.length) | 0];
      var c = Math.random() < 0.5 ? (peekSide(s, sp, vw, vh) || peekTop(s, sp, vw, vh)) : peekTop(s, sp, vw, vh);
      if (!c) { continue; }
      var cost = softCostIn(c.x + c.vx, c.y, c.vw, c.vh) * 2;
      if (hitBox(c.x + c.vx, c.y, c.vw, c.vh, roam.avoid.tight)) { cost += 4; }
      if (Math.abs(c.x - s.x) > 320) { cost += 0.15; }
      if (sp.area > 90000) { cost += 0.2; }        /* 큰 틀의 끝보다 작은 카드 모서리를 먼저 */
      if (cost < bestCost) { bestCost = cost; best = c; }
      if (cost < 0.1) { break; }
    }
    if (!best) { return false; }
    s.peek = best;
    s.actPhase = 'hide';
    s.x = best.x;
    s.y = best.flat ? best.y : best.y + spriteH(s) * 0.9 + 14;      /* 모서리 뒤에 숨은 자리 */
    s.tx = s.x; s.ty = s.y;
    s.flip = best.flip;
    s.el.style.clipPath = best.clip;
    s.el.style.webkitClipPath = best.clip;
    s.op = '0'; s.el.style.opacity = '0';
    s.hideUntil = now + 220;
    s.wait = 220;
    return true;
  }

  /* 3번: 글씨 위를 반투명하게 지나갑니다 */
  function startClear(s) {
    var spots = textSpots();
    if (!spots.length) { return false; }
    var vw = window.innerWidth, h = spriteH(s), z = spots[(Math.random() * spots.length) | 0];
    var x = clamp(z.l + Math.random() * Math.max(1, (z.r - z.l) - SW), 10, vw - SW - 10);
    var y = clamp(z.t + (z.b - z.t) / 2 - h / 2, 84, Math.min(window.innerHeight - h - 60, bounds().bottom - h + 8));
    s.tx = x; s.ty = y; s.sp = speedFor();
    if (x < s.x - 2) { s.flip = -1; } else if (x > s.x + 2) { s.flip = 1; }
    return true;
  }

  function pickAct(s) {
    if (roam.force) { return roam.force; }
    var w = { peek: ACT_W.peek, floor: ACT_W.floor, clear: ACT_W.clear };
    if (s.act === 'peek') { w.peek = w.peek * 0.58; }
    else if (s.act === 'floor') { w.floor = w.floor * 0.45; }
    else if (s.act === 'clear') { w.clear = w.clear * 0.45; }
    if (!peekSpots().length) { w.peek = 0; }
    if (floorY(s) == null) { w.floor = 0; }
    if (!textSpots().length) { w.clear = 0; }
    var total = w.peek + w.floor + w.clear;
    if (total <= 0) { return ''; }
    var r = Math.random() * total;
    if (r < w.peek) { return 'peek'; }
    if (r < w.peek + w.floor) { return 'floor'; }
    return 'clear';
  }

  function actRest() {
    if (calmMode()) { return 2600 + Math.random() * 3800; }
    return restMs();
  }

  function startAct(s, now) {
    var act = pickAct(s);
    s.act = act; s.actPhase = 'walk'; s.actLegs = 0; s.actFade = 1;
    if (act === 'peek') {
      if (startPeek(s, now)) { roam.actCount.peek++; return; }
      s.act = '';
    }
    if (act === 'floor') {
      var y = floorY(s), x = y == null ? null : floorTargetX(s, y);
      if (x != null) {
        s.floorY = y; s.tx = x; s.ty = y;
        s.sp = speedFor() * 0.9;
        s.actLegs = Math.random() < 0.55 ? 0 : 1;
        roam.actCount.floor++;
        if (x < s.x - 2) { s.flip = -1; } else if (x > s.x + 2) { s.flip = 1; }
        return;
      }
      s.act = '';
    }
    if (act === 'clear' && startClear(s)) { roam.actCount.clear++; return; }
    /* 셋 다 설 자리가 없으면 그냥 빈 자리로 걸어갑니다 */
    s.act = ''; s.actPhase = 'walk';
    var p = pickPoint(s);
    if (p) {
      s.tx = p.x; s.ty = p.y;
      if (s.tx < s.x - 2) { s.flip = -1; } else if (s.tx > s.x + 2) { s.flip = 1; }
    }
    s.sp = speedFor();
  }

  function endAct(s, now) {
    var wasPeek = s.act === 'peek';
    s.act = ''; s.actPhase = 'walk'; s.actLegs = 0; s.actFade = 1;
    s.el.style.clipPath = '';
    s.el.style.webkitClipPath = '';
    s.peek = null;
    s.wait = actRest();
    s.sp = speedFor();
    if (wasPeek) {
      /* 모서리에서 들어간 뒤에는 보이지 않는 새 자리에서 다시 나타납니다 */
      if (calmMode()) {
        s.calmSpot = calmSpotFor(s);
        if (s.calmSpot) { s.x = s.calmSpot.x; s.y = s.calmSpot.y; }
        s.tx = s.x; s.ty = s.y;
      } else {
        var p = pickPoint(s);
        if (p) { s.x = p.x; s.y = p.y; s.tx = p.x; s.ty = p.y; }
      }
      s.op = '0'; s.el.style.opacity = '0';
      return;
    }
    var q = pickPoint(s);
    if (q) {
      s.tx = q.x; s.ty = q.y;
      if (s.tx < s.x - 2) { s.flip = -1; } else if (s.tx > s.x + 2) { s.flip = 1; }
    }
  }

  function arrive(s, now) {
    s.zone = keyAt(s.x + SW / 2, s.y + spriteH(s)) || s.zone;
    if (s.act === 'peek') {
      if (s.actPhase === 'hide') {          /* 모서리 뒤에서 고개를 내밉니다 */
        if (s.peek && s.peek.flat) {
          s.actPhase = 'at';
          s.wait = 1500 + Math.random() * 1500;
          s.lookAt = now + 520;
          return;
        }
        s.actPhase = 'rise';
        s.ty = s.peek ? s.peek.y : s.y;
        s.sp = 0.55;
        s.wait = 0;
        return;
      }
      if (s.actPhase === 'rise') {
        s.actPhase = 'at';
        s.wait = 1500 + Math.random() * 1500;
        s.lookAt = now + 520;
        return;
      }
      if (s.actPhase === 'at') {           /* 두리번거리다가 다시 들어갑니다 */
        s.actPhase = 'back';
        s.tx = s.x;
        s.ty = s.y + spriteH(s) * 0.55;
        s.sp = 1.2;
        s.actFade = 0;
        s.wait = 0;
        return;
      }
      endAct(s, now);
      return;
    }
    if (s.act === 'floor') {
      if (s.actLegs > 0) {
        s.actLegs--;
        var nx = floorTargetX(s, s.floorY);
        if (nx != null) {
          s.tx = nx; s.ty = s.floorY;
          s.sp = speedFor() * (0.8 + Math.random() * 0.4);
          if (nx < s.x - 2) { s.flip = -1; } else if (nx > s.x + 2) { s.flip = 1; }
          s.wait = 120 + Math.random() * 420;
          return;
        }
      }
      endAct(s, now);
      return;
    }
    if (s.act === 'clear') {
      if (s.actPhase === 'walk') {         /* 글씨 위에 잠깐 머뭅니다 */
        s.actPhase = 'at';
        s.wait = 600 + Math.random() * 900;
        return;
      }
      endAct(s, now);
      return;
    }
    endAct(s, now);
  }

  function lookAround(s, now) {
    if (s.act !== 'peek' || s.actPhase !== 'at') { return; }
    if (now < (s.lookAt || 0)) { return; }
    s.lookAt = now + 620 + Math.random() * 780;
    s.flip = s.flip === 1 ? -1 : 1;
  }

  /* 지금 눈에 보이는 부분 (모서리 빼꼼일 때는 내민 머리 쪽만) */
  function visBox(s, bob) {
    if (s.peek) {
      return { l: s.x + s.peek.vx, t: s.y + (bob || 0), w: s.peek.vw, h: s.peek.vh };
    }
    return { l: s.x, t: s.y + (bob || 0), w: SW, h: spriteH(s) };
  }

  function opacityFor(s, over, now) {
    if (now < (s.hideUntil || 0)) { return '0'; }
    if (s.actFade === 0) { return '0'; }
    if (s.act === 'peek') { return '1'; }
    var vb = visBox(s, 0);
    var soft = softCostIn(vb.l, vb.t, vb.w, vb.h);
    var op = 1;
    if (soft > 0.25) { op = CLEAR_OP; }
    else if (soft > 0.1) { op = NEAR_OP; }
    if (over) { op = Math.min(op, 0.72); }
    return String(op);
  }

  function resetAct(s) {
    s.act = ''; s.actPhase = 'walk'; s.actLegs = 0; s.actFade = 1;
    s.peek = null; s.hideUntil = 0;
    s.el.style.clipPath = '';
    s.el.style.webkitClipPath = '';
    s.op = '';
    s.el.style.opacity = '';
  }

  /* 빈 자리로 걷는 기본 산책. 세 가지 연출도 이 위에서 움직입니다. */
  function roamUpdate(s, now) {
    /* 스크롤로 카드가 움직이면 모서리 빼꼼은 바로 접습니다 */
    if (s.act === 'peek' && s.peek) {
      if (!s.peek.el || !s.peek.el.isConnected) { endAct(s, now); return false; }
      var pr = s.peek.el.getBoundingClientRect();
      if (Math.abs(pr.top - s.peek.spT) > 8 || Math.abs(pr.left - s.peek.spL) > 8) { endAct(s, now); return false; }
    }
    if (s.wait > 0) {
      s.wait -= 16;
      s.zone = keyAt(s.x + SW / 2, s.y + spriteH(s));
      lookAround(s, now);
      return false;
    }
    var dx = s.tx - s.x, dy = s.ty - s.y;
    var d = Math.sqrt(dx * dx + dy * dy);
    if (d < 5) {
      if (!s.act) { startAct(s, now); return false; }
      arrive(s, now);
      return false;
    }
    /* 걷다가도 아주 가끔 방향을 바꿔 같은 길만 되풀이하지 않게 합니다 */
    if (!s.act && Math.random() < 0.0016) {
      var q = pickPoint(s);
      if (q) { s.tx = q.x; s.ty = q.y; s.sp = speedFor(); }
    }
    var sp = s.sp * (0.86 + 0.14 * Math.sin(now / 420 + s.lane));
    var nx = s.x + (dx / d) * Math.min(sp, d);
    var ny = s.y + (dy / d) * Math.min(sp, d);
    /* 지나가는 길에 꾸기 단추나 공유 단추가 있으면 돌아섭니다 */
    if (hitBox(nx, ny, SW, spriteH(s), roam.avoid.never)) {
      var alt = pickPoint(s);
      if (alt) { s.tx = alt.x; s.ty = alt.y; }
      s.wait = 120 + Math.random() * 260;
      return false;
    }
    s.x = nx;
    s.y = ny;
    s.zone = keyAt(s.x + SW / 2, s.y + spriteH(s)) || '';
    return true;
  }

  /* 주문서 1~6단계: 머리말 아래 여백에 서 있다가 가끔 카드 모서리로 갑니다 */
  function calmUpdate(s, now, band) {
    if (s.act === 'peek') { return roamUpdate(s, now); }
    var moving = false;
    if (s.calmSpot && band && Math.abs(band.top - s.calmSpot.y) > 2) { s.calmSpot = null; }
    if (!s.calmSpot) { s.calmSpot = calmSpotFor(s); }
    if (!s.calmSpot) {
      s.shown = false;
      s.calmOff = true;
      s.el.style.display = 'none';
      s.el.classList.remove('show', 'walk');
      return false;
    }
    s.calmWait -= 16;
    if (s.calmWait <= 0) {
      s.calmWait = 4200 + Math.random() * 5200;
      s.act = 'peek';
      if (startPeek(s, now)) { return roamUpdate(s, now); }
      s.act = '';
      if (Math.abs(s.calmSpot.x - s.x) < 2 && Math.random() < 0.5) { s.flip = -s.flip; }
    }
    /* 자리로는 천천히 걸어가 멈춥니다 (지나치지 않음) */
    var cdx = s.calmSpot.x - s.x, cdy = s.calmSpot.y - s.y;
    if (Math.abs(cdx) > 0.8) { moving = true; s.x += clamp(cdx * 0.06, -0.9, 0.9); }
    else { s.x = s.calmSpot.x; }
    if (Math.abs(cdy) > 0.8) { moving = true; s.y += clamp(cdy * 0.06, -0.9, 0.9); }
    else { s.y = s.calmSpot.y; }
    if (Math.abs(cdx) > 2) { s.flip = cdx > 0 ? 1 : -1; }
    s.tx = s.calmSpot.x; s.ty = s.calmSpot.y;
    return moving;
  }

  /* 다음에 걸어갈 자리: 화면 위아래 세 구간을 고루 돌고, 보이는 내용 칸의 위아래 빈 자리를 봅니다.
     버튼과 입력칸 위는 최대한 비키되, 빈 자리가 없을 때만 조금 겹쳐 섭니다. */
  function pickPoint(s) {
    refreshAvoid();
    var b = bounds(), vw = window.innerWidth, h = spriteH(s);
    var spots = zoneSpots();
    var third = (b.bottom - b.top) / 3;
    var best = null, bestCost = 1e9;
    for (var i = 0; i < 36; i++) {
      var px, py;
      if (i % 3 === 0) {
        var k = (Math.random() * 3) | 0;
        px = 12 + Math.random() * Math.max(1, vw - SW - 24);
        py = b.top + third * k + Math.random() * Math.max(1, third);
      } else if (spots.length) {
        var z = spots[(Math.random() * spots.length) | 0];
        var up = Math.random() < 0.5;
        px = clamp(z.l + Math.random() * Math.max(1, z.r - z.l), 12, vw - SW - 12);
        py = up ? z.t - h - Math.random() * 28 : z.b + Math.random() * 28;
      } else {
        px = 12 + Math.random() * Math.max(1, vw - SW - 24);
        py = b.top + Math.random() * Math.max(1, b.bottom - b.top);
      }
      py = clamp(py, b.top, b.bottom - h + 8);
      /* 켜기 단추, 뒤로 가기, 탭바, 공유 단추 위에는 서지 않습니다 */
      if (hitBox(px, py, SW, h, roam.avoid.never)) { continue; }
      var cost = softCostIn(px, py, SW, h) * 2 + nearCost(s, px, py);
      if (hitBox(px, py, SW, h, roam.avoid.hard)) { cost += 3.2; }
      /* 가까운 자리만 맴돌지 않고 화면 위아래를 고루 걷도록 멀리 가는 쪽을 살짝 미룹니다 */
      if (s && Math.abs(py - s.y) < 110 && Math.abs(px - s.x) < 150) { cost += 0.2; }
      if (cost < bestCost) { bestCost = cost; best = { x: px, y: py }; }
      if (cost < 0.15) { break; }
    }
    if (!best) {
      /* 뽑기만으로 자리를 찾지 못하면 화면을 촘촘히 훑어 안전한 자리를 찾습니다 */
      bestCost = 1e9;
      for (var gy = b.top; gy <= b.bottom - h + 8; gy += 28) {
        for (var gx = 12; gx <= vw - SW - 12; gx += 24) {
          if (hitBox(gx, gy, SW, h, roam.avoid.never)) { continue; }
          var c2 = softCostIn(gx, gy, SW, h) * 2 + nearCost(s, gx, gy);
          if (hitBox(gx, gy, SW, h, roam.avoid.hard)) { c2 += 3.2; }
          if (c2 < bestCost) { bestCost = c2; best = { x: gx, y: gy }; }
        }
      }
    }
    if (!best) { best = { x: 12 + Math.random() * Math.max(1, vw - SW - 24), y: b.bottom - h }; }
    return best;
  }

  function step() {
    if (!hidden && !guide.on) {
      var now = Date.now();
      roam.fr++;
      refreshAvoid();
      var calm = calmMode();
      var band = calm ? calmBand() : null;
      if (calm !== roam.calm) {
        roam.calm = calm;
        sprites.forEach(function (s) {
          s.calmSpot = null;
          s.calmWait = 900 + Math.random() * 1200;
          if (!s.followUntil) { s.wait = 200 + Math.random() * 600; }
        });
      }
      sprites.forEach(function (s) {
        /* 주문서 여백이 다시 보이면 그 자리로 돌아옵니다 */
        if (s.calmOff) {
          if (!calm || (band && band.h >= Math.min(30, spriteH(s) * 0.62))) {
            s.calmOff = false; s.shown = true; s.el.style.display = '';
            s.calmSpot = calm ? calmSpotFor(s) : null;
            if (s.calmSpot) { s.x = s.calmSpot.x; s.y = s.calmSpot.y; s.tx = s.x; s.ty = s.y; }
          }
        }
        if (s.el.style.display === 'none') { return; }
        var held = s.hold && now < s.hold;
        var chasing = s.followUntil && now < s.followUntil;
        var moving = false;
        if (chasing) {
          /* 짚은 자리로는 걸음이 조금 빠릅니다 (총총) */
          var fdx = s.tx - s.x, fdy = s.ty - s.y;
          var fd = Math.sqrt(fdx * fdx + fdy * fdy);
          if (fd < 4) {
            s.zone = keyAt(s.x + SW / 2, s.y + spriteH(s)) || s.zone;
            if (s.followText && !s.followShown) {
              s.followShown = true;
              bubbleFor(s, s.followText.text, s.followText.kind, s.followText.ms);
            }
          } else {
            moving = true;
            var fsp = 2.6;
            s.x += (fdx / fd) * Math.min(fsp, fd);
            s.y += (fdy / fd) * Math.min(fsp, fd);
            s.zone = keyAt(s.x + SW / 2, s.y + spriteH(s)) || '';
          }
        } else if (s.followUntil) {
          /* 설명이 끝나면 다시 산책으로 돌아갑니다 */
          s.followUntil = 0;
          s.followText = null;
          s.followShown = false;
          s.el.classList.remove('jt-follow', 'show');
          resetAct(s);
          s.sp = speedFor();
          s.wait = 240 + Math.random() * 520;
          s.calmSpot = null;
          follow.on = false;
        } else if (calm) {
          moving = calmUpdate(s, now, band);
        } else if (!held) {
          moving = roamUpdate(s, now);
        }
        var bob = moving ? Math.sin(now / 900 + s.lane) * 2 : 0;
        s.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + (s.y + bob).toFixed(1) + 'px,0)';
        if (moving !== s.walking) { s.walking = moving; s.el.classList.toggle('walk', moving); }
        if (s.flip !== s.drawnFlip) {
          s.drawnFlip = s.flip;
          s.imgEl.style.transform = 'scaleX(' + s.flip + ')';
        }
        /* 글씨 위를 지나갈 때는 반투명, 버튼 위는 살짝 비쳐 보이게 합니다 (가끔만 검사) */
        if ((roam.fr % 4) === 0) {
          var vb = visBox(s, bob);
          var over = hitBox(vb.l, vb.t, vb.w, vb.h, roam.avoid.hard);
          var op = s.followUntil ? '1' : opacityFor(s, over, now);
          if (op !== s.op) { s.op = op; s.el.style.opacity = op; }
        }
      });
    }
    requestAnimationFrame(step);
  }

    /* 무작위로 떠들던 말풍선은 쓰지 않습니다. */
  function cycleTalk() { return; }

  /* 지금 서 있는 자리의 대사를 먼저 꺼내고, 없으면 탭 대사로 넘어갑니다 */
    function linesFor() { return []; }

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
    s.bub.textContent = text;
    s.el.classList.add('show', 'walk');
    /* 말풍선이 떠 있는 동안은 잠깐 서 있어 끝이 잘리지 않게 합니다 */
    s.hold = Date.now() + (ms || 3800) + 80;
    /* 따라가서 말할 때는 자리 잡기에 맞춰 말풍선을 위나 아래로 둡니다 */
    if (s.followUntil) {
      s.el.classList.toggle('jt-below', !!s.followBelow);
      clampBubIn(s);
      var fbr = s.bub.getBoundingClientRect();
      if (s.followBelow && fbr.bottom > window.innerHeight - 6) {
        s.el.classList.remove('jt-below');
        clampBubIn(s);
      } else if (!s.followBelow && fbr.top < 4) {
        s.el.classList.add('jt-below');
        clampBubIn(s);
      }
    } else {
      s.el.classList.toggle('jt-below', s.y < bounds().top + 6);
      clampBubIn(s);
      /* 화면 위쪽이라 말풍선이 잘리면 발밑으로 내리고, 아래도 모자라면 다시 위로 올립니다 */
      var br = s.bub.getBoundingClientRect();
      if (br.top < 6 && !s.el.classList.contains('jt-below')) {
        s.el.classList.add('jt-below');
        clampBubIn(s);
      } else if (s.el.classList.contains('jt-below') && br.bottom > window.innerHeight - 6) {
        s.el.classList.remove('jt-below');
        clampBubIn(s);
      }
    }
    clearTimeout(s._t);
    s._t = setTimeout(function () { s.el.classList.remove('show'); }, ms || 3800);
  }

  /* ------------------------------ ⑦ 짚은 자리로 총총 따라가서 그 자리 설명하기 */
  /* 캐릭터는 뒤쪽 버튼을 가리지 않고(pointer-events: none), 짚은 자리바로 옆이나
     위아래 빈 자리에 섭니다. 설명이 끝난 뒤 6~8초가 지나면 다시 산책을 시작합니다. */
  var follow = { on: false, until: 0, scrollY: 0, sprite: null, seq: 0 };
  var TAP_MS = 7000;
  var tapTimer = 0;

    function spriteOf(char) {
    for (var i = 0; i < sprites.length; i++) { if (sprites[i].char === char) { return sprites[i]; } }
    return null;
  }

  /* 지금 탭의 담당 캐릭터 한 명만 씁니다 (화면에 미리 서 있지 않음) */
  function leadSprite() {
    var want = LEAD[activeTab] || 'jjeo';
    return spriteOf(want) || spriteOf('jjeo') || sprites[0] || null;
  }

    /* 짚은 설명만 거둡니다. 캐릭터는 하던 산책을 이어서 걷습니다. */
  function hideTap() {
    follow.on = false;
    clearTimeout(tapTimer);
    sprites.forEach(function (s) {
      s.followUntil = 0;
      s.followText = null;
      s.followShown = false;
      s.el.classList.remove('show', 'jt-appear', 'jt-follow');
      s.wait = 200 + Math.random() * 400;
    });
    follow.sprite = null;
  }
  function stopFollow() { hideTap(); }

  function sayOf(entry, target) {
    if (!entry) { return ''; }
    var t = entry.say;
    if (typeof t === 'function') {
      try { return t(target) || ''; } catch (e) { return ''; }
    }
    return t || '';
  }

  /* 짚은 요소에 가장 가까운 설명 항목을 찾습니다 */
  function touchEntry(el) {
    for (var i = 0; i < TOUCH_TALK.length; i++) {
      var t = el.closest(TOUCH_TALK[i].sel);
      if (t) { return { entry: TOUCH_TALK[i], target: t }; }
    }
    return null;
  }

  /* 짚은 자리 옆, 위, 아래 중에서 짚은 항목과 버튼, 글자를 가장 덜 가리는 자리 */
  function followSpotFor(el, px, py) {
    var vw = window.innerWidth, vh = window.innerHeight;
    var b = bounds();
    var top = Math.max(b.top - 24, 6);
    var bottom = Math.min(b.bottom + 14, vh - 62);
    if (bottom - top < 70) { bottom = Math.min(vh - 62, top + 70); }
    var r = el && el.getBoundingClientRect ? el.getBoundingClientRect() : null;
    var bw = Math.min(210, vw - 20), bh = 76;
    var SW = 48, mid = SW / 2;
    var cands = [];
    function add(x, y, below) { cands.push({ x: x, y: y, below: !!below }); }
    if (r && r.width > 4 && r.height > 4) {
      var cx = clamp(r.left + r.width / 2 - mid, 10, vw - SW - 8);
      var midY = clamp(py - 30, top, bottom);
      /* 단추 줄 안의 한칸이면 줄 바깥 오른쪽이나 왼쪽 빈 자리를 먼저 봅니다 */
      var pr = (el.parentNode && el.parentNode.getBoundingClientRect) ? el.parentNode.getBoundingClientRect() : null;
      if (pr && pr.width > r.width + 10 && pr.width < vw - 6) {
        add(clamp(pr.right + 6, 10, vw - SW - 8), midY, false);
        add(clamp(pr.left - SW - 6, 10, vw - SW - 8), midY, false);
      }
      /* 폭이 넓은 칸은 칸 안쪽 오른끝이나 왼끝에 서서 항목을 덜 가립니다 */
      if (r.width > vw * 0.7) {
        add(clamp(r.right - SW - 10, 10, vw - SW - 8), clamp(r.top + 10, top, bottom), false);
        add(clamp(r.right - SW - 10, 10, vw - SW - 8), clamp(r.bottom - SW - 10, top, bottom), true);
      }
      /* 작은 단추는 단추 아래나 위에 서서 말풍선을 단추 바깥으로 뺀니다 */
      if (r.width < 170) {
        add(cx, r.bottom + 10, true);
        add(cx, r.top - SW - 8, false);
      }
      add(clamp(r.right + 10, 10, vw - SW - 8), midY, false);
      add(clamp(r.left - SW - 10, 10, vw - SW - 8), midY, false);
      add(cx, r.top - SW - 8, false);
      add(cx, r.bottom + 10, true);
    }
    add(px + 16, clamp(py - 32, top, bottom), false);
    add(px - SW - 16, clamp(py - 32, top, bottom), false);
    add(clamp(px - mid, 10, vw - SW - 8), clamp(py - SW - 16, top, bottom), false);
    add(clamp(px - mid, 10, vw - SW - 8), clamp(py + 16, top, bottom), true);
    refreshAvoid();
    var best = null, bestCost = 1e9, scored = [];
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      var x = clamp(c.x, 10, vw - SW - 8);
      var y = clamp(c.y, top, bottom);
      var cost = i * 0.05;
      /* 캐릭터가 짚은 항목의 글자 쪽을 덮으면 크게 감점, 오른끝 빈 자리면 조금만 */
      if (r && x + SW > r.left - 2 && x < r.right + 2 && y + SW > r.top - 2 && y < r.bottom + 2) {
        var rightZone = (x > r.left + r.width * 0.6) && (y > r.top + r.height * 0.35);
        cost += rightZone ? 0.5 : 6;
        if (rightZone) { cost -= 0.6; }
      }
      if (hitBox(x + 4, y + 4, SW - 8, SW - 6, roam.avoid.hard)) { cost += 2.2; }
      /* 말풍선이 짚은 항목을 덮으면 감점, 다른 단추를 덮으면 더 크게 감점 */
      var bl = x + mid - bw / 2, br2 = bl + bw;
      if (br2 > vw - 10) { var d1 = br2 - (vw - 10); bl -= d1; br2 -= d1; }
      if (bl < 10) { var d2 = 10 - bl; bl += d2; br2 += d2; }
      var bt = c.below ? y + SW + 6 : y - bh - 6;
      var bb = c.below ? y + SW + 6 + bh : y - 6;
      if (r && br2 > r.left - 4 && bl < r.right + 4 && bb > r.top - 4 && bt < r.bottom + 4) { cost += 2.2; }
      if (hitBox(bl, bt, bw, bh, roam.avoid.hard)) { cost += 1.7; }
      cost += softCostIn(x, y, SW, SW) * 0.4;
      /* 말풍선이 큰 제목이나 설명 글자를 덮으면 살짝 감점 (덜 가리는 쪽으로) */
      cost += softCostIn(bl, bt, bw, bh) * 0.5;
      scored.push({ x: Math.round(x), y: Math.round(y), below: c.below, cost: Math.round(cost * 100) / 100 });
      if (cost < bestCost) { bestCost = cost; best = { x: x, y: y, below: c.below }; }
      if (cost < 0.06) { break; }
    }
    follow.lastSpots = scored;
    return best || { x: clamp(px - mid, 10, vw - SW - 8), y: clamp(py - 30, top, bottom), below: false };
  }

  /* 짚은 자리로 담당 캐릭터를 보내고, 도착하면 그 자리 설명을 말하게 합니다 */
    /* 손님이 누른 항목 옆으로 담당 캐릭터가 총총 걸어가 그 항목을 설명합니다.
     버튼은 가리지 않고(pointer-events: none), 설명이 끝나면 다시 산책합니다. */
  function followTo(entry, target, px, py, sayEl) {
    var s = leadSprite();
    if (!s) { return null; }
    var text = sayOf(entry, sayEl || target);
    if (!text) { return null; }
    var spot = followSpotFor(target, px, py);
    s.followUntil = 0;
    s.followText = null;
    s.followShown = false;
    s.shown = true;
    s.calmOff = false;
    s.el.style.display = '';
    s.bh = s.el.offsetHeight || 52;
    s.followUntil = Date.now() + TAP_MS + 900;
    s.followText = { text: text, kind: (entry && entry.kind) || 'happy', ms: TAP_MS };
    s.followShown = false;
    s.followBelow = !!spot.below;
    resetAct(s);
    s.wait = 0;
    s.hold = 0;
    s.sp = 1.7;
    s.tx = spot.x; s.ty = spot.y;
    if (spot.x < s.x - 2) { s.flip = -1; } else if (spot.x > s.x + 2) { s.flip = 1; }
    s.el.classList.remove('show', 'jt-appear');
    s.el.classList.add('jt-follow');
    s.el.classList.toggle('jt-below', !!spot.below);
    follow.on = true;
    follow.sprite = s;
    follow.until = s.followUntil;
    follow.scrollY = window.pageYOffset;
    return s;
  }

  /* 짚은 자리가 목록에 없으면 그 자리가 속한 구역 설명으로 대신합니다 */
  function zoneDetailAt(el, px, py) {
    var key = keyAt(px, py);
    if (key && ZONE_DETAIL[key]) { return ZONE_DETAIL[key]; }
    for (var i = 0; i < ZONES.length; i++) {
      var zs = document.querySelectorAll(ZONES[i][0]);
      for (var j = 0; j < zs.length; j++) {
        if (zs[j] === el || zs[j].contains(el)) { return ZONE_DETAIL[ZONES[i][1]] || ''; }
      }
    }
    return '';
  }

  function handleTap(px, py, el) {
    if (hidden || !sprites.length || !el || !el.closest) { return; }
    if (el.closest('#jtStage, #jtPaws, #jtNap, .jt-back, .jt-point, .jt-ring, .jt-shout, .jt-hearts, .jt-burst, #jjupIntro, #jiAfterglow')) { return; }
    if (guide.on || busy || introVisible()) { return; }
    /* 자동으로 뜬 안내가 있으면 지우고, 사용자가 짚은 자리 설명을 보여 줍니다 */
    if (document.querySelector('.jt-point--tip, .jt-point--land')) {
      hideLandingGuide();
      clearPoint();
    }
    var hit = touchEntry(el);
    if (hit && hit.entry.nav) {
      var entry = hit.entry, target = hit.target;
      follow.seq++;
      var seq = follow.seq;
      setTimeout(function () {
        if (seq !== follow.seq) { return; }
        if (hidden || guide.on || busy || introVisible()) { return; }
        if (document.querySelector('.jt-point--tip, .jt-point--land')) { return; }
        var after = entry.after ? document.querySelector(entry.after) : null;
        var r = after ? after.getBoundingClientRect() : null;
        if (r && r.width > 20 && r.height > 8) {
          followTo(entry, after, Math.min(r.left + r.width / 2, window.innerWidth - 60), r.top + Math.min(r.height, 24), target);
        } else if (target.isConnected) {
          var q = target.getBoundingClientRect();
          followTo(entry, target, q.left + q.width / 2, q.top + q.height / 2, target);
        }
      }, entry.delay || 1750);
      return;
    }
    if (hit) { followTo(hit.entry, hit.target, px, py); return; }
    var text = zoneDetailAt(el, px, py) || '여기를 짚어 보셨네요! 모르는 건 카카오톡 채널로 물어보셔도 돼요!';
    followTo({ say: text, kind: 'happy' }, el.closest('section, .card, .wcard') || el, px, py);
  }

  /* 짚기, 누르기, 손가락 올리기를 모두 받습니다 (스크롤 제스처는 짚기로 보지 않음) */
  function bindTapWatch() {
    if (bindTapWatch.done) { return; }
    bindTapWatch.done = true;
    var t = { x: 0, y: 0, at: 0, moved: false, el: null, handled: 0, pointer: false };

    function point(e) {
      if (e.touches && e.touches.length) { return { x: e.touches[0].clientX, y: e.touches[0].clientY }; }
      if (e.changedTouches && e.changedTouches.length) { return { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY }; }
      return { x: e.clientX || 0, y: e.clientY || 0 };
    }

    function down(e) {
      if (e.pointerType) { t.pointer = true; }
      if (e.touches && e.touches.length > 1) { t.moved = true; return; }
      var p = point(e);
      t.x = p.x; t.y = p.y; t.at = Date.now(); t.moved = false; t.el = e.target;
      if (e.pointerType === 'mouse') {
        if (e.button === 0) { t.handled = Date.now(); handleTap(p.x, p.y, e.target); }
        return;
      }
      if (e.pointerType == null && !e.touches) { t.pointer = false; }
    }

    function move(e) {
      if (!t.at) { return; }
      if (e.pointerType === 'mouse') { return; }
      var p = point(e);
      if (Math.abs(p.x - t.x) > 12 || Math.abs(p.y - t.y) > 12) { t.moved = true; }
    }

    function up(e) {
      if (!t.at) { return; }
      var quick = Date.now() - t.at < 900;
      var moved = t.moved;
      t.at = 0;
      if (e.pointerType === 'mouse') { return; }
      if (!quick || moved) { return; }
      var p = point(e);
      t.handled = Date.now();
      handleTap(p.x, p.y, e.target || t.el);
    }

    function click(e) {
      if (t.pointer) { return; }
      if (Date.now() - t.handled < 700) { return; }
      var p = point(e);
      t.handled = Date.now();
      handleTap(p.x, p.y, e.target);
    }

    function focus(e) {
      var el = e.target;
      if (!el || !el.tagName) { return; }
      var tag = el.tagName.toLowerCase();
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'select') { return; }
      if (Date.now() - t.handled < 900) { return; }
      var r = el.getBoundingClientRect();
      if (!r.height) { return; }
      t.handled = Date.now();
      handleTap(r.left + Math.min(r.width - 12, Math.max(24, r.width / 2)), r.top + r.height / 2, el);
    }

    document.addEventListener('pointerdown', down, { passive: true, capture: true });
    document.addEventListener('pointermove', move, { passive: true, capture: true });
    document.addEventListener('pointerup', up, { passive: true, capture: true });
    document.addEventListener('pointercancel', function () { t.moved = true; t.at = 0; }, { passive: true, capture: true });
    /* 포인터 사건이 없는 예전 브라우저에서는 손가락 사건으로 받습니다 */
    document.addEventListener('touchstart', down, { passive: true, capture: true });
    document.addEventListener('touchmove', move, { passive: true, capture: true });
    document.addEventListener('touchend', up, { passive: true, capture: true });
    document.addEventListener('click', click, { passive: true, capture: true });
    document.addEventListener('focusin', focus, true);

    /* 검수용: 주소에 touchtest=1을 붙였을 때만 열리는 작은 창 */
    if (/[?&]touchtest=1(\b|&|$)/.test(location.search)) {
      window.__jtTouch = {
        talk: TOUCH_TALK, zoneTalk: ZONE_DETAIL, handleTap: handleTap,
        lead: leadSprite, follow: follow, state: t, spot: followSpotFor, sprites: sprites
      };
    }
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

    /* 탭을 옮기면 그 탭의 담당 캐릭터가 이어서 걷습니다. */
  function batonPass(prevTab, nextTab) {
    hideTap();
    busy = false;
    quiet = false;
    if (nextTab) { activeTab = nextTab; }
    applyCast();
    placeNap();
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

  /* 지금 탭의 담당 캐릭터를 화면에 세웁니다 (나머지는 조용히 들어갑니다).
     주문서를 쓰는 중이면 위쪽 여백으로 올려 보냅니다. */
  function applyCast() {
    if (!stage) { return; }
    if (hidden) { stage.style.display = 'none'; return; }
    stage.style.display = '';
    var next = CAST[activeTab] || ['jjeo'];
    var b = bounds(), vw = window.innerWidth;
    var calm = calmMode();
    var band = calm ? calmBand() : null;
    sprites.forEach(function (s, i) {
      var on = next.indexOf(s.char) > -1;
      if (!on || guide.on) {
        s.shown = false;
        s.calmOff = false;
        resetAct(s);
        s.el.style.display = 'none';
        s.el.classList.remove('show', 'walk');
        return;
      }
      var wasOff = !s.shown || s.el.style.display === 'none';
      s.shown = true;
      s.calmOff = false;
      resetAct(s);
      s.el.style.display = '';
      s.bh = s.el.offsetHeight || s.bh || 52;
      if (wasOff) {
        var x0 = clamp(18 + i * (vw - 120) / 3 + Math.random() * 36, 12, vw - SW - 10);
        var y0 = clamp(b.top + 18 + Math.random() * Math.max(10, Math.min(150, b.bottom - b.top - 70)), b.top, b.bottom);
        s.x = x0; s.y = y0; s.tx = x0; s.ty = y0;
        s.wait = 240 + Math.random() * 1300;
        s.sp = speedFor();
        s.calmSpot = null;
        s.calmWait = 1200 + Math.random() * 1800;
      } else {
        s.x = clamp(s.x, 12, vw - SW - 10);
        s.y = clamp(s.y, b.top, b.bottom);
        s.tx = clamp(s.tx, 12, vw - SW - 10);
        s.ty = clamp(s.ty, b.top, b.bottom);
      }
      if (calm && band) {
        s.calmSpot = calmSpotFor(s);
        if (s.calmSpot) {
          s.x = clamp(s.x, 8, vw - SW - 10);
          s.y = s.calmSpot.y; s.ty = s.calmSpot.y; s.tx = s.x;
        }
      }
      s.el.style.transform = 'translate3d(' + s.x.toFixed(1) + 'px,' + s.y.toFixed(1) + 'px,0)';
    });
  }

  /* 처음 설치할 때 담당만 보이게 */
    function syncCast(nextTab) {
    if (nextTab) { activeTab = nextTab; }
    applyCast();
  }

  /* -------------------- 6단계 완료 축하: 세 캐릭터가 화면 여기저기서 궁뎅이 하트 뿅뿅 */
  /* 고정 박스는 없앴습니다. 주문서 화면은 그대로 보이고, 캐릭터와 말풍선만 떠 있습니다. */
  var FETE_TEXT = '대단해요! 여기서 끝이 아니에요! 이제 얼른 복사하고 카톡방에 붙여넣기 해서 보내 주세요!';
  var FETE_COLORS = ['#F0577A', '#FFC1D2', '#FFD86B', '#9BD7A6', '#8FC7F0', '#F7A8C4', '#FFFFFF'];
  var HEART_COLORS = ['#E8365F', '#FF5C86', '#F0577A', '#FF8FA9'];
  /* 왼쪽 위, 오른쪽 위, 아래쪽. 세 캐릭터 모두 원본 얼굴 그대로입니다. */
  var FETE_PARTY = [
    { k: 'jjeo', alt: '쩌쩌비', cls: 'jtf-p1' },
    { k: 'mom', alt: '바쏘아', cls: 'jtf-p2' },
    { k: 'cherry', alt: '체리본', cls: 'jtf-p3' }
  ];
  var fete = { on: false, stage: null, timer: 0, beat: 0, bubbleTimer: 0 };
  var feteStep = 0;   /* 같은 6단계에서 두 번 띄우지 않습니다 */

  function finishCelebration() {
    if (!fete.on) { return; }
    fete.on = false;
    clearTimeout(fete.timer);
    clearTimeout(fete.bubbleTimer);
    clearInterval(fete.beat);
    fete.timer = 0; fete.beat = 0; fete.bubbleTimer = 0;
    var el = fete.stage;
    fete.stage = null;
    /* 축하가 끝나면 담당 캐릭터가 다시 산책합니다 */
    applyCast();
    if (!el) { return; }
    el.classList.add('jtf-out');
    setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 380);
  }

  /* 궁뎅이에서 하트가 뿅뿅 뿜어져 나옵니다. 캐릭터마다 따로, 0.36초마다 한 번씩 */
  function buttHearts(stage) {
    var bodies = [].slice.call(stage.querySelectorAll('.jtf-body'));
    if (!bodies.length) { return; }

    function puff(body) {
      var butt = body.querySelector('.jtf-butt');
      if (!butt) { return; }
      var n = 3 + ((Math.random() * 3) | 0);
      for (var i = 0; i < n; i++) {
        var h = document.createElement('i');
        h.className = 'jtf-h';
        h.textContent = '♥';
        var side = (Math.random() < .5 ? -1 : 1);
        h.style.setProperty('--dx', (side * (12 + Math.random() * 18)).toFixed(0) + 'px');
        h.style.setProperty('--dy', (-(2 + Math.random() * 20)).toFixed(0) + 'px');
        h.style.setProperty('--rt', ((Math.random() * 44) - 22).toFixed(0) + 'deg');
        h.style.setProperty('--sc', (0.9 + Math.random() * 0.45).toFixed(2));
        h.style.color = HEART_COLORS[(Math.random() * HEART_COLORS.length) | 0];
        h.style.fontSize = (8 + Math.random() * 5).toFixed(0) + 'px';
        h.style.animationDelay = (Math.random() * 0.16).toFixed(2) + 's';
        butt.appendChild(h);
        (function (node) {
          setTimeout(function () { if (node.parentNode) { node.parentNode.removeChild(node); } }, 1500);
        })(h);
      }
    }

    bodies.forEach(puff);
    if (reducedMotion()) { return; }
    fete.beat = setInterval(function () { bodies.forEach(puff); }, 300);
  }

  function throwConfetti() {
    if (reducedMotion()) { return; }
    var layer = document.createElement('div');
    layer.className = 'jtf-conf';
    layer.setAttribute('aria-hidden', 'true');
    var html = '';
    for (var i = 0; i < 20; i++) {
      var left = (Math.random() * 100).toFixed(1);
      var delay = (Math.random() * 1.7).toFixed(2);
      var dur = (2.3 + Math.random() * 1.7).toFixed(2);
      var color = FETE_COLORS[(Math.random() * FETE_COLORS.length) | 0];
      var w = (3 + Math.random() * 3).toFixed(0);
      var h = (5 + Math.random() * 4).toFixed(0);
      var rot = Math.round(Math.random() * 360);
      html += '<i style="left:' + left + '%;width:' + w + 'px;height:' + h + 'px;background:' + color +
        ';animation-delay:' + delay + 's;animation-duration:' + dur + 's;--jt-rot:' + rot + 'deg"></i>';
    }
    layer.innerHTML = html;
    document.body.appendChild(layer);
    setTimeout(function () { if (layer.parentNode) { layer.parentNode.removeChild(layer); } }, 5600);
  }

  /* 주문서 6단계에 닿으면 세 캐릭터가 화면 여기저기서 툭 튀어나와 엉덩이를 흔들며 하트를 뿅뿅 뿜습니다. */
  function celebrate() {
    var step6 = document.querySelector('#wiz [data-wstep="6"]');
    if (!step6 || fete.on) { return; }
    hideTap();
    clearPoint();
    var old = document.querySelector('.jt-fete');   /* 예전 고정 박스가 남아 있으면 지웁니다 */
    if (old && old.parentNode) { old.parentNode.removeChild(old); }

    var st = document.createElement('div');
    st.className = 'jtf-stage';
    st.innerHTML = FETE_PARTY.map(function (p) {
      return '<div class="jtf-party ' + p.cls + '"><div class="jtf-body">' +
        '<img src="' + BASE + p.k + '-orig.png" alt="' + p.alt + '">' +
        '<span class="jtf-butt"></span>' +
        '</div></div>';
    }).join('') +
      '<p class="jtf-bubble" role="status">' +
        '<b class="jtf-kicker">짝짝짝! 주문서 완성!</b>' +
        '<span class="jtf-msg">' + FETE_TEXT + '</span>' +
      '</p>';
    document.body.appendChild(st);
    fete.on = true;
    fete.stage = st;
    throwConfetti();
    buttHearts(st);
    /* 말풍선은 5초만 보여 주고 부드럽게 사라집니다. 캐릭터와 궁뎅이 하트는 그대로 15초입니다. */
    clearTimeout(fete.bubbleTimer);
    fete.bubbleTimer = setTimeout(function () {
      var b = fete.stage && fete.stage.querySelector('.jtf-bubble');
      if (!b) { return; }
      b.classList.add('jtf-bubble-out');
      setTimeout(function () { if (b.parentNode) { b.parentNode.removeChild(b); } }, 700);
    }, 5000);
    fete.timer = setTimeout(finishCelebration, 15000);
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
    if (n === 6) {
      showCopyGuide();
      if (feteStep !== 6) { celebrate(); }
    } else {
      hideCopyGuide();
      finishCelebration();
    }
    feteStep = n;
    placeNap();

    var c = stepChar(n);
    if (c === orderChar) { return; }
    orderChar = c;
    CAST.order = [c];
    LEAD.order = c;
    TALK.order = ORDER_TALK[c];
    /* 단계가 바뀌면 그 단계 담당 캐릭터로 바뀝니다 */
    hideTap();
    applyCast();
    placeNap();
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
    stopFollow();
    guide.on = true;
    quiet = true;
    /* 복사 단추 옆에 체리본이 서므로 돌아다니는 캐릭터는 잠깐 들어갑니다 */
    sprites.forEach(function (s) {
      s.shown = false;
      s.el.style.display = 'none';
      s.el.classList.remove('show', 'walk');
    });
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
    /* 복사 안내가 끝나면 담당 캐릭터가 다시 산책합니다 */
    applyCast();
  }

  /* 캐릭터가 거슬릴 때 쓰는 작은 글씨 단추. 누르면 확실히 꺼지고, 다시 누르면 켜집니다.
     (캐릭터 자체는 눌리지 않습니다) */
  function buildNap() {
    var b = document.createElement('button');
    b.type = 'button'; b.id = 'jtNap'; b.className = 'jt-nap';
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      setToon(hidden);
    });
    document.body.appendChild(b);
    syncNap();
    placeNap();
  }

  /* 캐릭터 켜기 / 끄기 (끄면 45초 뒤에 저절로 돌아오지 않습니다) */
  function setToon(on) {
    hidden = !on;
    hideTap();
    clearPoint();
    if (stage) { stage.style.display = hidden ? 'none' : ''; }
    sprites.forEach(function (s) {
      s.shown = false;
      s.calmOff = false;
      resetAct(s);
      s.el.classList.remove('show', 'walk');
      s.el.style.display = 'none';
    });
    if (!hidden) { applyCast(); }
    syncNap();
    placeNap();
  }

  function syncNap() {
    var b = document.getElementById('jtNap');
    if (!b) { return; }
    b.textContent = hidden ? '캐릭터 켜기' : '캐릭터 끄기';
    b.setAttribute('aria-pressed', hidden ? 'true' : 'false');
    b.setAttribute('aria-label', hidden ? '캐릭터 켜기' : '캐릭터 끄기');
    b.title = b.textContent;
  }

  /* '캐릭터 끄기' 단추 자리.
     주문서를 쓰는 동안에는 바닥 단추 줄(wiz-nav) 안에 작게 붙여
     뒤로 가기와 주문서 단추를 가리지 않습니다. 그 밖에서는 탭바 위 오른쪽입니다. */
  function placeNap() {
    var b = document.getElementById('jtNap');
    if (!b) { return; }
    var calm = calmMode();
    var row = document.querySelector('.wiz-nav-in');
    b.classList.toggle('jt-nap--inrow', calm);
    if (calm && row) {
      if (b.parentNode !== row) { row.appendChild(b); }
      b.style.top = ''; b.style.left = ''; b.style.right = ''; b.style.bottom = '';
      roam.nap = null;
      return;
    }
    if (b.parentNode !== document.body) { document.body.appendChild(b); }
    b.style.top = ''; b.style.left = ''; b.style.right = ''; b.style.bottom = '';
    roam.nap = null;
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
    stopFollow();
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

    function showLandingGuide() { return; }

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
    bindTapWatch();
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
        finishCelebration();
        setTimeout(function () {
          var next = document.body.getAttribute('data-tab') || 'order';
          if (next !== activeTab) { batonPass(activeTab, next); }
          activeTab = next;
          if (next === 'order') {
            var c = stepChar(wizStep());
            orderChar = c; CAST.order = [c]; LEAD.order = c; TALK.order = ORDER_TALK[c];
          }
        }, 80);
      });
    });


    // 화면을 돌리거나 창 크기가 바뀌면 캐릭터가 화면 밖으로 나가지 않게 다시 잡습니다
    window.addEventListener('resize', function () {
      var b = bounds();
      sprites.forEach(function (s) {
        s.bh = s.el.offsetHeight || s.bh || 52;
        s.x = clamp(s.x, 12, window.innerWidth - SW - 10);
        s.y = clamp(s.y, b.top, b.bottom);
        if (s.followUntil) {
          s.tx = clamp(s.tx, 10, window.innerWidth - SW - 10);
          s.ty = clamp(s.ty, b.top, b.bottom);
        } else {
          s.tx = s.x; s.ty = s.y;
        }
        s.calmSpot = null;
        if (s.el.classList.contains('show')) { clampBubIn(s); }
      });
      placeNap();
    });
    // 스크롤하면 지금 보이는 쪽으로 금방 옮겨 갑니다
    window.addEventListener('scroll', function () {
      var now = Date.now();
      /* 짚은 자리를 설명하는 중에 화면을 크게 내리면 따라가기를 멈춥니다 */
      if (follow.on && Math.abs(window.pageYOffset - follow.scrollY) > 60) { stopFollow(); }
      if (calmMode() || roam.nap) { placeNap(); }
      if (now - roam.scrollAt < 500) { return; }
      roam.scrollAt = now;
      roam.zones = [];
      sprites.forEach(function (s) {
        if (s.hold && Date.now() < s.hold) { return; }
        if (s.wait > 900) { s.wait = 300; }
      });
    }, { passive: true });
  }

    function guideStep1() { return; }

    function faqGuide() { return; }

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
