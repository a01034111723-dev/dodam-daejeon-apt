/* 도담부동산 · 고객 맞춤 계약진행현황판 */
(function () {
  'use strict';
  var D = window.DODAM;
  var esc = D.esc;
  var STORE_PREFIX = 'dodam.status.check.';

  function stepMarkInner(step, i) {
    if (step.state === 'done') return D.ico.check;
    return String(i + 1);
  }

  function boardHtml(d, tok) {
    var steps = d.steps || [];
    var total = steps.length;
    var doneCount = steps.filter(function (s) { return s.state === 'done'; }).length;
    var activeIdx = -1;
    steps.forEach(function (s, i) { if (s.state === 'active' && activeIdx < 0) activeIdx = i; });
    var active = activeIdx >= 0 ? steps[activeIdx] : null;

    var donePct = total ? (doneCount / total) * 100 : 0;
    var activePct = activeIdx >= 0 && total ? (0.55 / total) * 100 : 0;

    var checkIds = (d.checklist || []).map(function (c) { return c.id; });
    var checks = D.store.get(STORE_PREFIX + tok).filter(function (id) { return checkIds.indexOf(id) >= 0; });
    var checkedCount = checks.length;
    var chkTotal = (d.checklist || []).length;
    var chkPct = chkTotal ? Math.round((checkedCount / chkTotal) * 100) : 0;

    var stepsHtml = steps.map(function (s, i) {
      var state = s.state === 'done' ? 'done' : (s.state === 'active' ? 'active' : 'todo');
      var badge = state === 'done'
        ? '<span class="badge done">완료</span>'
        : (state === 'active'
          ? '<span class="badge active">진행중' + (s.due ? ' · ' + esc(D.dday(s.due)) : '') + '</span>'
          : '<span class="badge">예정</span>');

      var metaBits = [];
      if (state === 'done' && s.date) metaBits.push(D.dateLabel(s.date) + ' 완료');
      if (state !== 'done' && s.due) metaBits.push((state === 'active' ? '기한 ' : '예정 ') + D.dateLabel(s.due));
      if (state !== 'done' && !s.due && s.desc2) metaBits.push(esc(s.desc2));

      var tasksHtml = '';
      if (state === 'active' && s.tasks && s.tasks.length) {
        tasksHtml = '<ul class="step-tasks">' + s.tasks.map(function (t) {
          return '<li>' + esc(t) + '</li>';
        }).join('') + '</ul>';
      }

      return '<li class="step ' + state + '">' +
        '<span class="step-mark">' + stepMarkInner(s, i) + '</span>' +
        '<div class="step-head"><h3 class="step-title">' + esc(s.title) + '</h3>' + badge + '</div>' +
        (metaBits.length ? '<p class="step-meta">' + metaBits.join(' · ') + '</p>' : '') +
        (s.desc ? '<p class="step-desc">' + esc(s.desc) + '</p>' : '') +
        tasksHtml +
      '</li>';
    }).join('');

    var chkHtml = (d.checklist || []).map(function (c) {
      var on = checks.indexOf(c.id) >= 0;
      return '<li class="chk-item' + (on ? ' checked' : '') + '" data-id="' + esc(c.id) + '" role="checkbox" tabindex="0" aria-checked="' + on + '">' +
        '<span class="chk-box" aria-hidden="true">' + D.ico.check + '</span>' +
        '<span class="chk-body"><span class="chk-label">' + esc(c.label) + '</span>' +
          (c.note ? '<span class="chk-note">' + esc(c.note) + '</span>' : '') + '</span></li>';
    }).join('');

    var priceCells = [
      ['계약일', d.contractDate ? D.dateLabel(d.contractDate) : '–'],
      ['매매금액', d.price || '–'],
      ['거래 종류', d.type || d.trade || '–'],
      ['담당', '남미애 대표']
    ].map(function (p) {
      return '<div class="prop-cell"><dt>' + esc(p[0]) + '</dt><dd>' + esc(p[1]) + '</dd></div>';
    }).join('');

    var memoLines = ((d.memo && d.memo.lines) || []).map(function (l) {
      return '<li>' + l + '</li>';
    }).join('');

    var nowLine = active
      ? '지금은 <b>' + esc(active.title) + '</b>' + (active.due ? ' · ' + esc(D.dday(active.due)) : '')
      : '계약이 모두 마무리되었습니다';

    return '<section class="card prop">' +
        '<div class="prop-top"><div><h2 class="prop-name">' + esc(d.property) + '</h2>' +
          '<p class="prop-loc">' + (d.loc ? '<span class="nw">' + esc(d.loc) + '</span>' : '') +
          (d.unit ? '<span class="nw ' + (d.loc ? 'loc-sub' : '') + '">' + esc(d.unit) + '</span>' : '') + '</p></div>' +
          '<span class="prop-tag">' + esc(d.type || d.trade || '') + '</span></div>' +
        '<dl class="prop-grid">' + priceCells + '</dl>' +
      '</section>' +

      '<section class="card prog">' +
        '<div class="card-head"><h2 class="card-title">진행 단계<small>총 ' + total + '단계</small></h2>' +
          '<span class="prog-count"><b>' + doneCount + '<span class="t">/' + total + '</span></b> 완료</span></div>' +
        '<div class="prog-now"><span class="dot"></span><p>' + nowLine + '</p></div>' +
        '<div class="bar" aria-hidden="true"><span class="bar-done" style="width:' + donePct.toFixed(2) + '%"></span>' +
          '<span class="bar-active" style="width:' + activePct.toFixed(2) + '%"></span></div>' +
        '<ol class="steps" aria-label="진행 단계">' + stepsHtml + '</ol>' +
      '</section>' +

      '<section class="card chk">' +
        '<div class="card-head"><h2 class="card-title">고객 준비물<small>체크해 두세요</small></h2>' +
          '<span class="chk-meter"><span class="ring" style="--p:' + chkPct + '"><span>' + (chkPct === 100 ? '✓' : chkPct) + '</span></span>' + checkedCount + ' / ' + chkTotal + '</span></div>' +
        (d.checklistNote ? '<p class="chk-note" style="margin:7px 0 0">' + esc(d.checklistNote) + '</p>' : '') +
        '<ul class="chk-list">' + chkHtml + '</ul>' +
        '<div class="chk-foot"><p class="chk-hint">체크 상태는 이 휴대폰에만 저장됩니다.<br>준비물은 방문 전날 한 번 더 확인해 주세요.</p>' +
          '<button class="link-btn" type="button" data-chk-reset>체크 초기화</button></div>' +
      '</section>' +

      '<section class="card memo">' +
        '<div class="card-head"><h2 class="card-title">도담부동산 안내</h2></div>' +
        '<ul>' + memoLines + '</ul>' +
        '<p class="memo-sign">' + esc((d.memo && d.memo.sign) || '도담부동산 · 대표 남미애') + '</p>' +
      '</section>' +

      '<button class="board-guide-link" type="button" data-open-guide>' +
        '<span class="bgl-icon">' + D.ico.doc + '</span>' +
        '<span class="bgl-body"><strong>이 계약의 안심 가이드 보기</strong>' +
          '<span>진행 순서·용어·준비물·돈 정산을 한 번에 확인하세요</span></span>' +
        '<span class="bgl-go">' + D.ico.arrow + '</span>' +
      '</button>' +

      D.contactHtml({ msg: '진행 일정이 바뀌거나 서류 준비가 어려우시면 방문 전에 알려 주세요. 일정을 다시 맞춰 드리겠습니다.' });
  }

  function guideTypeOf(d) {
    var t = (d.type || '') + ' ' + (d.trade || '');
    if (t.indexOf('분양권') >= 0 || t.indexOf('입주권') >= 0) return 'presale';
    if (t.indexOf('전세') >= 0 || t.indexOf('월세') >= 0 || t.indexOf('임대') >= 0) return 'lease';
    return 'sale';
  }

  D.renderCustomer = function (root, d, tok, opts) {
    opts = opts || {};
    var view = opts.view === 'guide' ? 'guide' : 'board';

    root.innerHTML =
      '<section class="hero cust-hero' + (view === 'guide' ? ' compact' : '') + '">' +
        '<p class="eyebrow">계약 진행 현황 · ' + D.todayLabel() + ' 기준</p>' +
        '<p class="cust-line">' + esc(d.customer) + ' 님 · ' + D.todayLabel() + ' 기준</p>' +
        '<h1><span class="name">' + esc(d.customer) + '</span> 님의<br>계약 진행 상황</h1>' +
        '<p class="hero-sub">' + esc(d.greeting || '도담부동산이 진행 상황을 정리해 두었습니다. 궁금한 점은 언제든 연락 주세요.') + '</p>' +
      '</section>' +

      '<nav class="seg" role="tablist" aria-label="화면 전환">' +
        '<button type="button" class="seg-btn' + (view === 'board' ? ' on' : '') + '" data-view="board" role="tab" aria-selected="' + (view === 'board') + '">내 진행 현황</button>' +
        '<button type="button" class="seg-btn' + (view === 'guide' ? ' on' : '') + '" data-view="guide" role="tab" aria-selected="' + (view === 'guide') + '">계약 안심 가이드</button>' +
      '</nav>' +

      '<div class="pane" id="paneBoard"' + (view === 'board' ? '' : ' hidden') + '>' + boardHtml(d, tok) + '</div>' +
      '<div class="pane" id="paneGuide"' + (view === 'guide' ? '' : ' hidden') + '></div>';

    var paneBoard = root.querySelector('#paneBoard');
    var paneGuide = root.querySelector('#paneGuide');
    var guideType = guideTypeOf(d);
    var guideReady = false;

    function paintGuide() {
      D.renderGuide(paneGuide, {
        type: guideType,
        embedded: true,
        storeKey: 'dodam.guide.check.' + guideType,
        onBack: function () { switchView('board'); }
      });
      guideReady = true;
    }

    function switchView(v, push) {
      root.querySelectorAll('.seg-btn').forEach(function (b) {
        var on = b.getAttribute('data-view') === v;
        b.classList.toggle('on', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      paneBoard.hidden = v !== 'board';
      paneGuide.hidden = v !== 'guide';
      var hero = root.querySelector('.cust-hero');
      if (hero) hero.classList.toggle('compact', v === 'guide');
      if (v === 'guide' && !guideReady) paintGuide();
      if (v === 'guide') {
        D.setTopbar('계약 안심 가이드', '고객 전용', '');
      } else {
        D.setTopbar('계약 진행 현황', '고객 전용', '');
      }
      if (push !== false) {
        try {
          var u = new URL(location.href);
          if (v === 'guide') u.searchParams.set('view', 'guide');
          else u.searchParams.delete('view');
          history.replaceState(null, '', u.toString());
        } catch (e) {}
      }
      root.querySelector('.seg').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    root.querySelectorAll('.seg-btn').forEach(function (b) {
      b.addEventListener('click', function () { switchView(b.getAttribute('data-view')); });
    });

    paneBoard.querySelectorAll('[data-open-guide]').forEach(function (b) {
      b.addEventListener('click', function () { switchView('guide'); });
    });

    /* 체크리스트 */
    var list = paneBoard.querySelector('.chk-list');
    var chkTotal = (d.checklist || []).length;
    function syncMeter() {
      var on = list.querySelectorAll('.chk-item.checked').length;
      var pct = chkTotal ? Math.round((on / chkTotal) * 100) : 0;
      var meter = paneBoard.querySelector('.chk-meter');
      if (meter) {
        meter.innerHTML = '<span class="ring" style="--p:' + pct + '"><span>' + (pct === 100 ? '✓' : pct) + '</span></span>' + on + ' / ' + chkTotal;
      }
    }
    function toggle(item) {
      var id = item.getAttribute('data-id');
      var on = !item.classList.contains('checked');
      item.classList.toggle('checked', on);
      item.setAttribute('aria-checked', on ? 'true' : 'false');
      var arr = D.store.get(STORE_PREFIX + tok);
      var idx = arr.indexOf(id);
      if (on && idx < 0) arr.push(id);
      if (!on && idx >= 0) arr.splice(idx, 1);
      D.store.set(STORE_PREFIX + tok, arr);
      syncMeter();
    }
    list.addEventListener('click', function (e) {
      var item = e.target.closest ? e.target.closest('.chk-item') : null;
      if (item) toggle(item);
    });
    list.addEventListener('keydown', function (e) {
      if (e.key !== ' ' && e.key !== 'Enter') return;
      var item = e.target.closest ? e.target.closest('.chk-item') : null;
      if (item) { e.preventDefault(); toggle(item); }
    });
    var reset = paneBoard.querySelector('[data-chk-reset]');
    if (reset) {
      reset.addEventListener('click', function () {
        if (!window.confirm('체크한 준비물을 모두 해제할까요?')) return;
        D.store.set(STORE_PREFIX + tok, []);
        list.querySelectorAll('.chk-item.checked').forEach(function (el) {
          el.classList.remove('checked');
          el.setAttribute('aria-checked', 'false');
        });
        syncMeter();
        D.toast('체크를 초기화했습니다');
      });
    }

    D.foot.innerHTML = D.footerHtml('자료 갱신 ' + (d.updated ? D.dateLabel(d.updated) : D.todayLabel()) + ' · 고객 전용 페이지');
    D.foot.hidden = false;
    D.setTopbar('계약 진행 현황', '고객 전용', '');

    if (view === 'guide') paintGuide();
  };

  D.guideTypeOf = guideTypeOf;
})();
