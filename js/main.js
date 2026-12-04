const root = document.documentElement;
root.classList.add('js');

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('#theme-toggle');

function currentTheme() {
  return root.dataset.theme || (systemTheme.matches ? 'dark' : 'light');
}

function updateThemeButton() {
  const dark = currentTheme() === 'dark';
  themeButton.firstElementChild.textContent = dark ? '\u2600' : '\u263e';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

themeButton.addEventListener('click', () => {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch {
    // Keep the current theme if storage is blocked.
  }
  updateThemeButton();
});
systemTheme.addEventListener('change', updateThemeButton);
updateThemeButton();
themeButton.hidden = false;

const menuButton = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#site-nav');
const mobileLayout = matchMedia('(max-width: 47rem)');

function setMenuOpen(open) {
  navigation.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
}

menuButton.addEventListener('click', () => setMenuOpen(!navigation.classList.contains('open')));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenuOpen(false);
});
mobileLayout.addEventListener('change', () => setMenuOpen(false));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
menuButton.hidden = false;

// The placeholder stays visible until the image loads.
function loadImage(container) {
  const image = document.createElement('img');
  const placeholder = container.firstElementChild;
  image.alt = container.dataset.alt;
  image.loading = container.classList.contains('profile-media') ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.style.opacity = '0';

  image.addEventListener('load', () => {
    placeholder.hidden = true;
    image.style.opacity = '';
  });
  image.addEventListener('error', () => image.remove());
  image.src = container.dataset.image;
  container.append(image);
}

document.querySelectorAll('[data-image]').forEach(loadImage);

async function showResume() {
  const link = document.querySelector('#resume-download');
  if (!link) return;

  try {
    const response = await fetch(link.href, { method: 'HEAD' });
    const type = response.headers.get('content-type');
    if (!response.ok || !type || !type.startsWith('application/pdf')) return;
    link.hidden = false;
    document.querySelector('#resume-status').hidden = true;
  } catch {
    // Keep the unavailable message if the PDF cannot be checked.
  }
}

showResume();

function copyWithSelection(address) {
  const field = document.createElement('textarea');
  field.value = address;
  field.readOnly = true;
  field.className = 'visually-hidden';
  document.body.append(field);
  field.select();
  try {
    return document.execCommand('copy');
  } finally {
    field.remove();
    document.querySelector('#copy-email').focus();
  }
}

const copyButton = document.querySelector('#copy-email');
if (copyButton) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const address = document.querySelector('#email-address');
    const status = document.querySelector('#copy-status');
    try {
      await navigator.clipboard.writeText(address.textContent);
    } catch {
      let copied = false;
      try {
        copied = copyWithSelection(address.textContent);
      } catch {
        copied = false;
      }
      if (!copied) {
        const selection = window.getSelection();
        if (selection) {
          const range = document.createRange();
          range.selectNodeContents(address);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        status.textContent = 'Copy the email address shown above.';
        return;
      }
    }
    status.textContent = 'Email address copied.';
  });
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Demo submission successful. To contact me, please use the email link.');
    contactForm.reset();
  });
  document.querySelector('#contact-demo').hidden = false;
}
