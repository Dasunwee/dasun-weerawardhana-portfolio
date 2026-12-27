const dismissedKey = 'portfolio-cv-popup-dismissed';
let popupDismissed = false;

try {
  popupDismissed = sessionStorage.getItem(dismissedKey) === 'true';
} catch (error) {
  console.warn('Unable to read the CV popup session state.', error);
}

if (!popupDismissed) {
  const scriptUrl = document.currentScript.src;
  const cvUrl = new URL('assets/documents/Dasun_Weerawardhana_CV.pdf', scriptUrl).href;
  const iconsUrl = new URL('assets/images/icons.svg', scriptUrl).href;
  const popup = document.createElement('aside');
  popup.className = 'cv-popup';
  popup.setAttribute('aria-labelledby', 'cv-popup-title');
  popup.setAttribute('aria-hidden', 'true');
  popup.innerHTML = `
    <div class="cv-popup-heading">
      <span class="cv-popup-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none">
          <path d="M7 3.75h7l4.25 4.5v12H7a2 2 0 0 1-2-2v-12a2.5 2.5 0 0 1 2-2.5Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>
          <path d="M14 3.75v5h4.25M8.5 13h7M8.5 16.5h7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
      <h2 id="cv-popup-title">Looking for my CV?</h2>
      <button class="cv-popup-close" type="button" aria-label="Close CV download prompt">
        <svg class="icon-svg" aria-hidden="true"><use href="${iconsUrl}#icon-x"></use></svg>
      </button>
    </div>
    <p>Explore my professional background, skills and experience.</p>
    <a class="btn btn-primary cv-popup-download" download="Dasun_Weerawardhana_CV.pdf" aria-label="Download Dasun Weerawardhana's CV">
      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
        <path d="M10 2.5v10m0 0 3.5-3.5M10 12.5 6.5 9M3.5 13.5v3h13v-3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Download CV
    </a>
  `;
  popup.querySelector('.cv-popup-download').href = cvUrl;
  document.body.append(popup);

  popup.querySelector('.cv-popup-close').addEventListener('click', () => {
    popup.classList.remove('is-visible');
    popup.setAttribute('aria-hidden', 'true');
    try {
      sessionStorage.setItem(dismissedKey, 'true');
    } catch (error) {
      console.warn('Unable to save the CV popup session state.', error);
    }
  });

  window.setTimeout(() => {
    popup.classList.add('is-visible');
    popup.removeAttribute('aria-hidden');
  }, 3500);
}
