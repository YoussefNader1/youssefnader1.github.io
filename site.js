const arabic = document.documentElement.lang === 'ar';
const flow = document.querySelector('.flow');
const network = document.querySelector('.connection');

const states = arabic ? {
  offline: {
    sync: 'قيد الانتظار',
    office: 'بانتظار البيانات',
    caption: 'تظل عملية البيع محفوظة على الجهاز حتى تتم مزامنتها. ويمكن مواصلة البيع دون اتصال.',
  },
  online: {
    sync: 'تم الإرسال',
    office: 'تم التحديث',
    caption: 'عند عودة الاتصال، تُرسل عملية البيع المحفوظة وتظهر في تقارير لوحة الإدارة.',
  },
} : {
  offline: {
    sync: 'Queued',
    office: 'Waiting',
    caption: 'The sale stays on the register until it can sync. Checkout can continue offline.',
  },
  online: {
    sync: 'Sent',
    office: 'Updated',
    caption: 'Once connected, the sync service sends the queued sale and the back office can report it.',
  },
};

network.hidden = false;
network.addEventListener('click', (event) => {
  const button = event.target.closest('[data-network]');
  if (!button) return;

  const selected = button.dataset.network;
  const state = states[selected];
  flow.dataset.connection = selected;

  for (const option of network.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', option === button ? 'true' : 'false');
  }

  document.querySelector('#sync-state').textContent = state.sync;
  document.querySelector('#office-state').textContent = state.office;
  document.querySelector('#flow-caption').textContent = state.caption;
});

const filters = document.querySelector('.filters');
const projects = [...document.querySelectorAll('.project')];
const projectCount = document.querySelector('#project-count');
const numberFormat = new Intl.NumberFormat(arabic ? 'ar-EG' : 'en');

filters.hidden = false;
filters.addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;

  const filter = button.dataset.filter;
  for (const project of projects) {
    project.hidden = filter !== 'all' && project.dataset.stage !== filter;
  }

  for (const option of filters.querySelectorAll('button')) {
    option.setAttribute('aria-pressed', option === button ? 'true' : 'false');
  }

  const count = projects.filter((project) => !project.hidden).length;
  const formatted = numberFormat.format(count);
  projectCount.textContent = arabic
    ? 'عدد المشاريع المعروضة: ' + formatted
    : formatted + (count === 1 ? ' project shown' : ' projects shown');
});

document.querySelector('.services').addEventListener('click', (event) => {
  const link = event.target.closest('[data-project-link]');
  if (link && document.getElementById(link.hash.slice(1))?.hidden) {
    filters.querySelector('[data-filter="all"]').click();
  }
});

const languageSwitch = document.querySelector('[data-language-switch]');
const otherLanguage = new URL(languageSwitch.href);

function syncLanguageLink() {
  otherLanguage.hash = window.location.hash;
  languageSwitch.href = otherLanguage.href;
  const project = document.getElementById(window.location.hash.slice(1));
  const details = project?.classList.contains('project') && project.querySelector('.project-details');
  if (details) details.open = true;
}

syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);
