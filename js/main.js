const root = document.documentElement;
root.classList.add('js');

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const themeButton = document.querySelector('#theme-toggle');

function updateThemeButton() {
  const dark = (root.dataset.theme || (systemTheme.matches ? 'dark' : 'light')) === 'dark';
  themeButton.firstElementChild.textContent = dark ? '\u2600' : '\u263e';
  themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
}

themeButton.addEventListener('click', () => {
  const next = themeButton.getAttribute('aria-label') === 'Switch to light mode' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('portfolio-theme', next);
  } catch {
    // The current page can still change themes when storage is disabled.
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

// Keep unavailable assets as placeholders and load only real images.
async function availableAsset(url, contentType) {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok && response.headers.get('content-type')?.startsWith(contentType);
  } catch {
    return false;
  }
}

async function loadImage(container) {
  if (!await availableAsset(container.dataset.image, 'image/')) return;
  const image = document.createElement('img');
  image.alt = container.dataset.alt;
  image.loading = container.classList.contains('profile-media') ? 'eager' : 'lazy';
  image.decoding = 'async';
  image.addEventListener('load', () => {
    container.firstElementChild.hidden = true;
  }, { once: true });
  image.addEventListener('error', () => image.remove(), { once: true });
  image.src = container.dataset.image;
  container.append(image);
}

const imageSlots = document.querySelectorAll('[data-image]');
if ('IntersectionObserver' in window) {
  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      imageObserver.unobserve(target);
      loadImage(target);
    });
  }, { rootMargin: '250px' });
  imageSlots.forEach((slot) => imageObserver.observe(slot));
} else {
  imageSlots.forEach(loadImage);
}

async function showResume() {
  const link = document.querySelector('#resume-download');
  if (!link || !await availableAsset(link.href, 'application/pdf')) return;
  link.hidden = false;
  document.querySelector('#resume-status').hidden = true;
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
        // Offer manual copying if browser permissions block both methods.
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
