/* 도담부동산 · 대전 아파트·분양권 실거래가 */
'use strict';

const PAGE_SIZE = 40;
const GU_ORDER = ['전체', '유성구', '서구', '중구', '동구', '대덕구'];
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];

const state = {
  tab: 'apt',
  gu: '전체',
  query: '',
  sort: 'date',
  shown: PAGE_SIZE,
  data: { apt: [], presale: [], news: [], meta: null },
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
  const [apt, presale, news, meta] = await Promise.all([
    loadJSON('data/apt-trades.json', []),
    loadJSON('data/presale-trades.json', []),
    loadJSON('data/news.json', []),
    loadJSON('data/meta.json', null),
  ]);
  state.data = { apt, presale, news, meta };
  state.ready = true;

  const params = new URLSearchParams(location.search);
  const t = params.get('tab');
  if (t === 'presale' || t === 'news') state.tab = t;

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
  el.controls.hidden = isNews;
  el.sort.closest('.select-wrap').hidden = isNews;
  renderSummary();
  if (isNews) renderNews(); else renderList();
}

function renderChips() {
  if (state.tab === 'news') return;
  const src = rows();
  el.chips.innerHTML = GU_ORDER.map((g) => {
    const n = src.filter((r) => !r.canceled && (g === '전체' || r.gu === g)).length;
    if (g !== '전체' && n === 0) return '';
    return `<button type="button" class="chip${state.gu === g ? ' is-active' : ''}" data-gu="${esc(g)}"
      role="button" aria-pressed="${state.gu === g}">${esc(g)}<span class="cnt">${n}</span></button>`;
  }).join('');
}

function renderSummary() {
  if (!state.ready) return;
  const isNews = state.tab === 'news';

  if (isNews) {
    el.statLabel1.textContent = '총 소식';
    el.statLabel2.textContent = '다음 일정';
    el.statLabel3.textContent = '최근 소식일';
    const news = state.data.news || [];
    const total = news.length;
    const latest = news.reduce((m, n) => (n.date > m ? n.date : m), '');
    const today = new Date().toISOString().slice(0, 10);
    const upcoming = news
      .filter((n) => n.nextDate && n.nextDate >= today)
      .sort((a, b) => (a.nextDate < b.nextDate ? -1 : 1))[0];

    el.statCount.innerHTML = `${total}<span class="unit">건</span>`;
    el.statCountSub.textContent = '도안·대전 개발소식';
    el.statMax.classList.remove('sm');
    if (upcoming) {
      el.statMax.textContent = shortDate(upcoming.nextDate);
      el.statMax.classList.remove('sm');
      el.statMaxSub.textContent = upcoming.nextLabel || '예정 일정';
    } else {
      el.statMax.textContent = '-';
      el.statMaxSub.textContent = '예정 일정 없음';
    }
    el.statRecent.textContent = latest ? shortDate(latest) : '-';
    el.statRecentSub.textContent = '최근 소식일';
    return;
  }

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

function renderNews() {
  const news = (state.data.news || []).slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1));
  el.resultLine.innerHTML = `<b>${news.length}</b>건의 개발소식`;
  el.filterNote.hidden = true;
  el.list.innerHTML = news.map((n) => `
    <article class="news-card">
      <div class="news-top">
        <span class="news-date">${esc(dateLabel(n.date))}</span>
        <span class="news-region">${esc(n.region)}</span>
      </div>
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
