/* 도담부동산 · 대전 아파트·분양권 실거래가 */
'use strict';

const PAGE_SIZE = 40;
const GU_ORDER = ['전체', '유성구', '서구', '중구', '동구', '대덕구'];
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

const state = {
  tab: 'apt',
  gu: '전체',
  newsCat: '전체',
  loanType: 'all',
  query: '',
  sort: 'date',
  shown: PAGE_SIZE,
  data: { apt: [], presale: [], news: [], loans: null, meta: null },
  ready: false,
};

const $ = (id) => document.getElementById(id);
const el = {
  stats: $('stats'), chips: $('chips'), search: $('search'), searchClear: $('searchClear'),
  sort: $('sort'), list: $('list'), more: $('moreBtn'), moreCount: $('moreCount'),
  resultLine: $('resultLine'), filterNote: $('filterNote'), empty: $('empty'),
  controls: $('controls'), installBtn: $('installBtn'), sheet: $('installSheet'),
  sheetBody: $('sheetBody'), sheetClose: $('sheetClose'), notice: $('notice'),
  updated: $('updated'), heroEyebrow: $('heroEyebrow'),
  statCount: $('statCount'), statCountSub: $('statCountSub'),
  statMax: $('statMax'), statMaxSub: $('statMaxSub'),
  statRecent: $('statRecent'), statRecentSub: $('statRecentSub'),
  statLabel1: $('statLabel1'), statLabel2: $('statLabel2'), statLabel3: $('statLabel3'),
  loanPanel: $('loanPanel'), loanBase: $('loanBase'), loanCards: $('loanCards'),
  loanChecklist: $('loanChecklist'), loanComplex: $('loanComplex'),
  loanTips: $('loanTips'), loanNotice: $('loanNotice'), loanCount: $('loanCount'),
  listHead: document.querySelector('.list-head'),
};

/* ---------- helpers ---------- */
const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

function wonSplit(man) {
  if (man == null) return { main: '-', unit: '' };
  if (man >= 10000) {
    const eok = Math.floor(man / 10000);
    const rest = man % 10000;
    return rest
      ? { main: `${eok}억 ${rest.toLocaleString('ko-KR')}만`, unit: '원' }
      : { main: `${eok}억`, unit: '원' };
  }
  return { main: man.toLocaleString('ko-KR') + '만', unit: '원' };
}

function dateLabel(iso) {
  if (!iso) return '-';
  const [y, m, d] = iso.split('-');
  return `${y}.${m}.${d}`;
}

function shortDate(iso) {
  if (!iso) return '-';
  const [, m, d] = iso.split('-');
  return `${Number(m)}.${d}`;
}

function weekday(iso) {
  if (!iso) return '';
  const dt = new Date(iso + 'T00:00:00');
  return isNaN(dt) ? '' : WEEK[dt.getDay()];
}

function pyeong(area) {
  if (!area) return '';
  return (area / 3.305785).toFixed(1);
}

const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, '');

/* ---------- data ---------- */
async function loadJSON(path, fallback) {
  try {
    const res = await fetch(path, { cache: 'no-cache' });
    if (!res.ok) throw new Error(res.status);
    return await res.json();
  } catch (err) {
    console.warn('[도담] 데이터 로드 실패:', path, err);
    return fallback;
  }
}

async function boot() {
  const [apt, presale, news, loans, meta] = await Promise.all([
    loadJSON('data/apt-trades.json', []),
    loadJSON('data/presale-trades.json', []),
    loadJSON('data/news.json', []),
    loadJSON('data/loan-rates.json', null),
    loadJSON('data/meta.json', null),
  ]);
  state.data = { apt, presale, news, loans, meta };
  state.ready = true;

  const params = new URLSearchParams(location.search);
  const t = params.get('tab');
  if (t === 'presale' || t === 'news' || t === 'loan') state.tab = t;

  bind();
  renderAll();
  if (meta) {
    el.notice.textContent = meta.notice || '';
    el.updated.textContent = meta.updated ? dateLabel(meta.updated) : '';
    if (meta.periodFrom && meta.periodTo) {
      el.heroEyebrow.textContent =
        `${meta.periodFrom.slice(0, 4)}년 ${Number(meta.periodFrom.slice(5, 7))}월 · 대전광역시`;
    }
  }
}

/* ---------- filtering ---------- */
function rows() {
  const src = state.tab === 'apt' ? state.data.apt : state.data.presale;
  return Array.isArray(src) ? src : [];
}

function filtered() {
  const q = norm(state.query);
  return rows().filter((r) => {
    if (state.gu !== '전체' && r.gu !== state.gu) return false;
    if (q && !(norm(r.name).includes(q) || norm(r.dong).includes(q))) return false;
    return true;
  });
}

function sorted(list) {
  const arr = list.slice();
  if (state.sort === 'high') {
    arr.sort((a, b) => (b.amount || 0) - (a.amount || 0) || (a.date < b.date ? 1 : -1));
  } else if (state.sort === 'low') {
    arr.sort((a, b) => (a.amount || 0) - (b.amount || 0) || (a.date < b.date ? 1 : -1));
  } else {
    arr.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.amount || 0) - (a.amount || 0)));
  }
  return arr;
}

/* ---------- render ---------- */
function renderAll() {
  document.querySelectorAll('.tab').forEach((b) => {
    const on = b.dataset.tab === state.tab;
    b.classList.toggle('is-active', on);
    b.setAttribute('aria-selected', on ? 'true' : 'false');
  });
  const isNews = state.tab === 'news';
  const isLoan = state.tab === 'loan';
  el.controls.hidden = false;
  el.sort.closest('.select-wrap').hidden = isNews || isLoan;
  el.search.closest('.search').hidden = isNews || isLoan;
  el.loanPanel.hidden = !isLoan;
  el.list.hidden = isLoan;
  el.listHead.hidden = isLoan;
  el.more.hidden = true;
  el.empty.hidden = true;
  el.chips.setAttribute('aria-label', isLoan ? '대출 유형' : isNews ? '소식 구분' : '자치구 필터');
  renderSummary();
  if (isLoan) renderLoan();
  else if (isNews) renderNews();
  else renderList();
}

function chipHTML(kind, value, label, count, active) {
  return `<button type="button" class="chip${active ? ' is-active' : ''}" data-${kind}="${esc(value)}"
      role="button" aria-pressed="${active}">${esc(label)}<span class="cnt">${count}</span></button>`;
}

function renderChips() {
  if (state.tab === 'news') { renderNewsChips(); return; }
  if (state.tab === 'loan') { renderLoanChips(); return; }
  const src = rows();
  el.chips.innerHTML = GU_ORDER.map((g) => {
    const n = src.filter((r) => !r.canceled && (g === '전체' || r.gu === g)).length;
    if (g !== '전체' && n === 0) return '';
    return chipHTML('gu', g, g, n, state.gu === g);
  }).join('');
}

function renderNewsChips() {
  const news = state.data.news || [];
  const cats = ['전체', '단지소식', '개발소식'];
  el.chips.innerHTML = cats.map((c) => {
    const n = c === '전체' ? news.length : news.filter((x) => x.category === c).length;
    return chipHTML('newscat', c, c, n, state.newsCat === c);
  }).join('');
}

function renderLoanChips() {
  const loans = state.data.loans || {};
  const items = Array.isArray(loans.items) ? loans.items : [];
  const types = Array.isArray(loans.types) ? loans.types : [];
  const total = chipHTML('loantype', 'all', '전체', items.length, state.loanType === 'all');
  el.chips.innerHTML = total + types.map((t) => {
    const n = items.filter((x) => x.type === t.id).length;
    return chipHTML('loantype', t.id, t.label, n, state.loanType === t.id);
  }).join('');
}

function renderSummary() {
  if (!state.ready) return;
  if (state.tab === 'loan') { renderLoanSummary(); return; }
  if (state.tab === 'news') { renderNewsSummary(); return; }

  const list = filtered();
  el.statLabel1.textContent = state.tab === 'presale' ? '총 분양권 거래' : '총 거래건수';
  el.statLabel2.textContent = '최고가 거래';
  el.statLabel3.textContent = '최근 거래일';
  const live = list.filter((r) => !r.canceled);
  const canceled = list.length - live.length;

  el.statCount.innerHTML = `${live.length.toLocaleString('ko-KR')}<span class="unit">건</span>`;
  el.statCountSub.textContent = canceled > 0 ? `해제 ${canceled}건 제외` : '해제 거래 제외';

  const top = live.reduce((a, b) => ((b.amount || 0) > (a.amount || 0) ? b : a), live[0] || null);
  if (top) {
    const w = wonSplit(top.amount);
    el.statMax.innerHTML = `${esc(w.main)}<span class="unit">${w.unit}</span>`;
    el.statMax.classList.toggle('sm', w.main.length > 9);
    el.statMaxSub.textContent = `${top.name} ${top.dong ? '· ' + top.dong : ''}`.trim();
  } else {
    el.statMax.textContent = '-';
    el.statMax.classList.remove('sm');
    el.statMaxSub.textContent = '거래 없음';
  }

  const latest = live.reduce((m, r) => (r.date > m ? r.date : m), '');
  const onLatest = live.filter((r) => r.date === latest).length;
  el.statRecent.textContent = latest ? shortDate(latest) : '-';
  el.statRecentSub.textContent = latest ? `${weekday(latest)}요일 · ${onLatest}건` : '거래 없음';
}

function tradeCard(r) {
  const w = wonSplit(r.amount);
  const py = pyeong(r.area);
  const tags = [];
  if (r.kind) tags.push(`<span class="tag kind">${esc(r.kind)}</span>`);
  tags.push(`<span class="tag${r.deal === '직거래' ? ' dir' : ''}">${esc(r.deal || '중개거래')}</span>`);
  if (r.canceled) tags.push('<span class="tag cancel">해제</span>');

  const metaLine = [
    r.area ? `${r.area}㎡` : '',
    py ? `${py}평` : '',
  ].filter(Boolean).join(' · ');
  const metaLine2 = [
    r.floor ? `${r.floor}층` : '',
    r.built ? `${r.built}년 준공` : '',
  ].filter(Boolean).join(' · ');

  return `<article class="card${r.canceled ? ' is-canceled' : ''}">
    <div class="card-top">
      <h2 class="card-title">${esc(r.name)}</h2>
      ${r.gu ? `<span class="card-gu">${esc(r.gu)}</span>` : ''}
    </div>
    <p class="card-loc">${esc(r.dong)}<span class="dot"></span>${esc(dateLabel(r.date))}${weekday(r.date) ? ` (${weekday(r.date)})` : ''}</p>
    <div class="card-main">
      <div class="price">${esc(w.main)}<span class="unit">${w.unit}</span></div>
      <div class="card-meta">
        ${metaLine ? `<div><strong>${esc(metaLine)}</strong></div>` : ''}
        ${metaLine2 ? `<div>${esc(metaLine2)}</div>` : ''}
      </div>
    </div>
    <div class="card-tags">${tags.join('')}</div>
  </article>`;
}

function renderList() {
  renderChips();
  const all = filtered();
  const list = sorted(all);
  const live = list.filter((r) => !r.canceled).length;
  const canceled = list.length - live;

  el.resultLine.innerHTML = `<b>${list.length.toLocaleString('ko-KR')}</b>건` +
    (canceled ? ` <span style="color:#9C5B54">· 해제 ${canceled}</span>` : '');
  el.filterNote.hidden = !state.query;
  el.filterNote.textContent = state.query ? `'${state.query}' 검색 결과` : '';

  const page = list.slice(0, state.shown);
  el.list.innerHTML = page.map(tradeCard).join('');
  el.empty.hidden = list.length !== 0;

  const rest = list.length - page.length;
  if (rest > 0) {
    el.more.hidden = false;
    el.moreCount.textContent = `(${rest.toLocaleString('ko-KR')}건)`;
  } else {
    el.more.hidden = true;
  }
}

function renderNewsSummary() {
  const all = state.data.news || [];
  const news = state.newsCat === '전체' ? all : all.filter((n) => (n.category || '개발소식') === state.newsCat);
  const complexN = news.filter((n) => n.category === '단지소식').length;
  const devN = news.length - complexN;
  const latest = news.reduce((m, n) => (n.date > m ? n.date : m), '');
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = news
    .filter((n) => n.nextDate && n.nextDate >= today)
    .sort((a, b) => (a.nextDate < b.nextDate ? -1 : 1))[0];

  el.statLabel1.textContent = '총 소식';
  el.statLabel2.textContent = '다음 일정';
  el.statLabel3.textContent = '최근 소식일';
  el.statCount.innerHTML = `${news.length}<span class="unit">건</span>`;
  el.statCountSub.textContent = `단지소식 ${complexN} · 개발소식 ${devN}`;
  el.statMax.classList.remove('sm');
  if (upcoming) {
    el.statMax.textContent = shortDate(upcoming.nextDate);
    el.statMaxSub.textContent = upcoming.nextLabel || '예정 일정';
  } else {
    el.statMax.textContent = '-';
    el.statMaxSub.textContent = '예정 일정 없음';
  }
  el.statRecent.textContent = latest ? shortDate(latest) : '-';
  el.statRecentSub.textContent = '최근 소식일';
}

function lowestOf(items) {
  const arr = (items || []).filter((i) => typeof i.rateMin === 'number');
  if (!arr.length) return null;
  return arr.reduce((a, b) => (b.rateMin < a.rateMin ? b : a));
}

function rateLabel(n) {
  return Number(n).toFixed(2);
}

function renderLoanSummary() {
  const loans = state.data.loans || {};
  const items = Array.isArray(loans.items) ? loans.items : [];
  const base = loans.baseRate || {};
  const market = lowestOf(items.filter((i) => i.type === 'buy' || i.type === 'presale'));
  const policy = lowestOf(items.filter((i) => i.type === 'policy'));

  el.statLabel1.textContent = '기준금리';
  el.statLabel2.textContent = '주담대 최저';
  el.statLabel3.textContent = '정책대출 최저';

  el.statCount.innerHTML = `${esc(String(base.value || '-').replace('연 ', ''))}`;
  el.statCountSub.textContent = '2026-11-26 0.25%p 인상';
  el.statMax.classList.remove('sm');
  el.statMax.innerHTML = market ? `${rateLabel(market.rateMin)}<span class="unit">%</span>` : '-';
  el.statMaxSub.textContent = market ? `${market.institution} ${market.name}` : '자료 없음';
  el.statRecent.innerHTML = policy ? `${rateLabel(policy.rateMin)}<span class="unit">%</span>` : '-';
  el.statRecentSub.textContent = policy ? `${policy.name}` : '자료 없음';
}

function renderLoan() {
  renderLoanChips();
  const loans = state.data.loans || {};
  const items = Array.isArray(loans.items) ? loans.items : [];
  const types = Array.isArray(loans.types) ? loans.types : [];
  const order = types.map((t) => t.id);
  const list = items
    .filter((i) => state.loanType === 'all' || i.type === state.loanType)
    .slice()
    .sort((a, b) => (order.indexOf(a.type) - order.indexOf(b.type))
      || (Number(b.highlight) - Number(a.highlight))
      || (a.rateMin - b.rateMin));

  const base = loans.baseRate || {};
  el.loanBase.innerHTML = base.value
    ? `<div class="base-pill"><span>${esc(base.label || '기준금리')}</span><strong>${esc(base.value)}</strong></div>
       <p class="base-note">${esc(base.note || '')}</p>`
    : '';

  const typeName = (id) => {
    const t = types.find((x) => x.id === id);
    return t ? t.label : '';
  };

  el.loanCards.innerHTML = list.map((it) => {
    const prefer = (it.prefer || []).slice(0, 3).join(' · ');
    return `<article class="card loan-card">
      <div class="card-top">
        <div class="loan-title-wrap">
          <span class="loan-inst">${esc(it.institution)} · ${esc(typeName(it.type))}</span>
          <h2 class="card-title">${esc(it.name)}</h2>
        </div>
        ${it.badge ? `<span class="loan-badge">${esc(it.badge)}</span>` : ''}
      </div>
      <div class="loan-rate"><span class="loan-rate-label">${esc(it.rateText)}</span></div>
      ${it.rateNote ? `<p class="loan-note">${esc(it.rateNote)}</p>` : ''}
      <div class="loan-facts"><span class="loan-fact">한도 ${esc(it.limitText)}</span></div>
      ${it.conditions && it.conditions.length ? `<ul class="loan-conds">${it.conditions.slice(0, 3).map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      ${prefer ? `<p class="loan-prefer"><b>우대</b> ${esc(prefer)}</p>` : ''}
      <div class="news-foot">
        <span class="news-source">${esc(it.basis || '')} · ${esc((it.source && it.source.name) || '출처')}</span>
        ${it.source && it.source.url ? `<a class="news-link" href="${esc(it.source.url)}" target="_blank" rel="noopener noreferrer">출처 보기
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-7 7M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg></a>` : ''}
      </div>
    </article>`;
  }).join('');

  el.resultLine.innerHTML = '';
  el.loanCount.innerHTML = `<b>${list.length}</b>개 상품` +
    (state.loanType === 'all' ? '' : ` · ${esc(typeName(state.loanType))}`);
  el.filterNote.hidden = true;

  el.loanChecklist.innerHTML = (loans.checklist || []).map((c) => `
    <li class="check-item">
      <div class="check-head"><strong>${esc(c.item)}</strong><span>${esc(c.effect)}</span></div>
      <p>${esc(c.how)}</p>
    </li>`).join('');

  el.loanComplex.innerHTML = (loans.complexGuide || []).map((g) => `
    <div class="cg-item">
      <h4>${esc(g.title)}</h4>
      <p>${esc(g.body)}</p>
    </div>`).join('');

  el.loanTips.innerHTML = (loans.tips || []).map((t) => `<li>${esc(t)}</li>`).join('');
  el.loanNotice.textContent = loans.notice || '';
}

function renderNews() {
  renderNewsChips();
  const all = state.data.news || [];
  const news = (state.newsCat === '전체' ? all : all.filter((n) => (n.category || '개발소식') === state.newsCat))
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  const complexN = news.filter((n) => n.category === '단지소식').length;
  el.resultLine.innerHTML = `<b>${news.length}</b>건의 소식` +
    (state.newsCat === '전체' ? ` <span style="color:#6E7A73">· 단지소식 ${complexN} · 개발소식 ${news.length - complexN}</span>` : '');
  el.filterNote.hidden = true;
  el.list.innerHTML = news.map((n) => `
    <article class="news-card">
      <div class="news-top">
        <span class="news-cat${n.category === '단지소식' ? ' is-complex' : ''}">${esc(n.category || '개발소식')}</span>
        <span class="news-date">${esc(dateLabel(n.date))}</span>
        <span class="news-region">${esc(n.region)}</span>
      </div>
      ${n.complex ? `<p class="news-complex">${esc(n.complex)}</p>` : ''}
      <h3>${esc(n.title)}</h3>
      <p class="news-sum">${esc(n.summary)}</p>
      ${n.nextDate ? `<p class="news-next">📌 ${esc(shortDate(n.nextDate))} · ${esc(n.nextLabel || '예정')}</p>` : ''}
      <div class="news-foot">
        <span class="news-source">${esc(n.source || '출처')}</span>
        ${n.url ? `<a class="news-link" href="${esc(n.url)}" target="_blank" rel="noopener noreferrer">원문 보기
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-7 7M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/></svg></a>` : ''}
      </div>
    </article>`).join('');
  el.empty.hidden = news.length !== 0;
  el.more.hidden = true;
}

/* ---------- events ---------- */
let searchTimer = null;

function bind() {
  document.querySelectorAll('.tab').forEach((b) => {
    b.addEventListener('click', () => {
      state.tab = b.dataset.tab;
      state.gu = '전체';
      state.newsCat = '전체';
      state.loanType = 'all';
      state.query = '';
      state.shown = PAGE_SIZE;
      el.search.value = '';
      el.searchClear.hidden = true;
      history.replaceState(null, '', state.tab === 'apt' ? location.pathname : `?tab=${state.tab}`);
      renderAll();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  el.chips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    if (chip.dataset.loantype) {
      state.loanType = chip.dataset.loantype;
      renderAll();
      return;
    }
    if (chip.dataset.newscat) {
      state.newsCat = chip.dataset.newscat;
      renderAll();
      return;
    }
    state.gu = chip.dataset.gu;
    state.shown = PAGE_SIZE;
    renderAll();
  });

  el.search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    const v = el.search.value;
    el.searchClear.hidden = !v;
    searchTimer = setTimeout(() => {
      state.query = v.trim();
      state.shown = PAGE_SIZE;
      renderAll();
    }, 110);
  });

  el.searchClear.addEventListener('click', () => {
    el.search.value = '';
    el.searchClear.hidden = true;
    state.query = '';
    state.shown = PAGE_SIZE;
    renderAll();
    el.search.focus();
  });

  el.sort.addEventListener('change', () => {
    state.sort = el.sort.value;
    state.shown = PAGE_SIZE;
    renderAll();
  });

  el.more.addEventListener('click', () => {
    state.shown += PAGE_SIZE;
    renderList();
  });

  $('resetBtn').addEventListener('click', () => {
    state.gu = '전체';
    state.query = '';
    state.shown = PAGE_SIZE;
    el.search.value = '';
    el.searchClear.hidden = true;
    renderAll();
  });

  // PWA install
  el.installBtn.addEventListener('click', onInstallClick);
  el.sheetClose.addEventListener('click', closeSheet);
  el.sheet.addEventListener('click', (e) => { if (e.target === el.sheet) closeSheet(); });
}

/* ---------- PWA ---------- */
let deferredPrompt = null;
const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (!isStandalone()) el.installBtn.classList.remove('is-hidden');
});

window.addEventListener('appinstalled', () => {
  deferredPrompt = null;
  el.installBtn.classList.add('is-hidden');
});

async function onInstallClick() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (_) {}
    deferredPrompt = null;
    return;
  }
  openSheet();
}

function openSheet() {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua);
  const isAndroid = /Android/.test(ua);
  let html;
  if (isIOS) {
    html = `<ol>
      <li>사파리 하단의 <b>공유</b> 버튼을 누릅니다.</li>
      <li>목록에서 <b>홈 화면에 추가</b>를 선택합니다.</li>
      <li>오른쪽 위 <b>추가</b>를 누르면 앱처럼 열립니다.</li>
    </ol>`;
  } else if (isAndroid) {
    html = `<ol>
      <li>크롬 오른쪽 위 <b>⋮</b> 메뉴를 엽니다.</li>
      <li><b>앱 설치</b> 또는 <b>홈 화면에 추가</b>를 선택합니다.</li>
      <li>설치를 누르면 홈 화면에 도담부동산 아이콘이 생깁니다.</li>
    </ol>`;
  } else {
    html = `<ol>
      <li>주소창 오른쪽의 <b>설치</b> 아이콘을 누릅니다.</li>
      <li>또는 브라우저 메뉴에서 <b>앱 설치</b>를 선택합니다.</li>
    </ol>`;
  }
  el.sheetBody.innerHTML = html +
    `<p class="hint">한 번 설치해 두면 인터넷 주소를 찾지 않고 홈 화면에서 바로 실거래가를 확인하실 수 있습니다.</p>`;
  el.sheet.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeSheet() {
  el.sheet.hidden = true;
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !el.sheet.hidden) closeSheet();
});

/* ---------- service worker ---------- */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((e) => console.warn('[도담] SW 등록 실패', e));
  });
}

boot();
