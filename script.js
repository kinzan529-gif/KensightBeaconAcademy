/**
 * Kensight Beacon Institute of Technology (KBIT)
 * Shared website interactions
 *
 * This file contains only reusable interface behaviour:
 * - mobile navigation
 * - active navigation state
 * - back-to-top control
 * - accessible frontend form feedback
 */

'use strict';

const KBIT = {
  selectors: {
    header: '.main-header',
    navigation: '.main-nav',
    navigationLinks: '.main-nav a',
    admissionForm: '#admissionForm',
    contactForm: '#contactForm'
  },

  messages: {
    admissionSuccess:
      'Thank you! This frontend prototype has validated your admission application successfully. Data storage will be enabled when the backend is connected.',
    contactSuccess:
      'Thank you! This frontend prototype has validated your message successfully. Message delivery will be enabled when the backend is connected.',
    formError: 'Please complete all required fields correctly before submitting.'
  }
};

/** Return the current HTML file name, including GitHub Pages home routes. */
function getCurrentPage() {
  const page = window.location.pathname.split('/').pop();
  return page || 'index.html';
}

/** Add an active state and aria-current to the current navigation link. */
function initialiseActiveNavigation() {
  const currentPage = getCurrentPage();

  document.querySelectorAll(KBIT.selectors.navigationLinks).forEach((link) => {
    const linkPage = link.getAttribute('href');
    const isCurrentPage = linkPage === currentPage;

    link.classList.toggle('active', isCurrentPage);

    if (isCurrentPage) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

/** Create and control the responsive navigation menu. */
function initialiseMobileNavigation() {
  const header = document.querySelector(KBIT.selectors.header);
  const navigation = document.querySelector(KBIT.selectors.navigation);

  if (!header || !navigation || header.querySelector('.mobile-toggle')) {
    return;
  }

  navigation.id = 'primary-navigation';

  const toggleButton = document.createElement('button');
  toggleButton.className = 'mobile-toggle';
  toggleButton.type = 'button';
  toggleButton.setAttribute('aria-label', 'Open navigation menu');
  toggleButton.setAttribute('aria-controls', navigation.id);
  toggleButton.setAttribute('aria-expanded', 'false');
  toggleButton.innerHTML = '<span aria-hidden="true">☰</span>';

  navigation.before(toggleButton);

  const closeMenu = () => {
    navigation.classList.remove('is-open');
    toggleButton.setAttribute('aria-expanded', 'false');
    toggleButton.setAttribute('aria-label', 'Open navigation menu');
    toggleButton.innerHTML = '<span aria-hidden="true">☰</span>';
  };

  toggleButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');

    toggleButton.setAttribute('aria-expanded', String(isOpen));
    toggleButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
    toggleButton.innerHTML = isOpen
      ? '<span aria-hidden="true">×</span>'
      : '<span aria-hidden="true">☰</span>';
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      closeMenu();
    }
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      toggleButton.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 950) {
      closeMenu();
    }
  });
}

/** Add a keyboard-accessible back-to-top button. */
function initialiseBackToTopButton() {
  const button = document.createElement('button');
  button.className = 'back-to-top';
  button.type = 'button';
  button.setAttribute('aria-label', 'Back to top');
  button.title = 'Back to top';
  button.innerHTML = '<span aria-hidden="true">↑</span>';
  document.body.appendChild(button);

  const updateVisibility = () => {
    button.classList.toggle('is-visible', window.scrollY > 450);
  };

  window.addEventListener('scroll', updateVisibility, { passive: true });
  updateVisibility();

  button.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/** Add one subtle portfolio disclosure to every page footer. */
function addPortfolioDisclosure() {
  const footer = document.querySelector('.footer');

  if (!footer || footer.querySelector('.portfolio-disclosure')) {
    return;
  }

  const note = document.createElement('p');
  note.className = 'portfolio-disclosure container';
  note.textContent =
    'Frontend portfolio prototype representing the future digital vision of KBIT.';

  footer.appendChild(note);
}

/** Create or reuse an accessible status message for a form. */
function getFormStatus(form) {
  let status = form.querySelector('.form-status');

  if (!status) {
    status = document.createElement('div');
    status.className = 'form-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    form.appendChild(status);
  }

  return status;
}

/** Remove invalid styling once a field becomes valid. */
function initialiseFieldValidation(form) {
  form.querySelectorAll('input, select, textarea').forEach((field) => {
    field.addEventListener('input', () => {
      if (field.checkValidity()) {
        field.classList.remove('is-invalid');
        field.removeAttribute('aria-invalid');
      }
    });

    field.addEventListener('invalid', () => {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
    });
  });
}

/** Handle a frontend-only form while clearly stating that no data is stored. */
function initialisePrototypeForm(formSelector, successMessage) {
  const form = document.querySelector(formSelector);

  if (!form) {
    return;
  }

  const status = getFormStatus(form);
  initialiseFieldValidation(form);

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    status.className = 'form-status';
    status.textContent = '';

    if (!form.checkValidity()) {
      form.querySelectorAll(':invalid').forEach((field) => {
        field.classList.add('is-invalid');
        field.setAttribute('aria-invalid', 'true');
      });

      status.classList.add('is-error');
      status.textContent = KBIT.messages.formError;
      form.reportValidity();
      return;
    }

    status.classList.add('is-success');
    status.textContent = successMessage;
    status.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}



/** Show the admissions announcement whenever the home page loads. */
function initialiseAdmissionPopup() {
  const isHomePage =
    window.location.pathname.endsWith('/') ||
    window.location.pathname.endsWith('/index.html');

  if (!isHomePage) {
    return;
  }

  const popupMarkup = `
    <div class="admission-popup-overlay" id="admissionPopup">
      <div
        class="admission-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="admissionPopupTitle"
      >
        <button
          class="admission-popup-close"
          id="closeAdmissionPopup"
          type="button"
          aria-label="Close admissions announcement"
        >×</button>

        <div class="admission-popup-top">
          <h2 class="admission-popup-title" id="admissionPopupTitle">
            ADMISSIONS <span>OPEN</span>
          </h2>
          <p class="admission-popup-subtitle">LIMITED SEATS — ENROLL NOW!</p>
        </div>

        <div class="admission-batch-label">BATCH TIMINGS</div>

        <div class="admission-timings">
          <div class="admission-time-row">
            <div class="admission-time-icon" aria-hidden="true">☼</div>
            <div>
              <strong>MORNING BATCH</strong>
              <span>08:00 AM – 10:00 AM</span>
            </div>
          </div>

          <div class="admission-time-row">
            <div class="admission-time-icon" aria-hidden="true">◉</div>
            <div>
              <strong>EVENING BATCH</strong>
              <span>03:00 PM – 05:00 PM</span>
            </div>
          </div>

          <div class="admission-time-row">
            <div class="admission-time-icon" aria-hidden="true">☾</div>
            <div>
              <strong>WEEKEND BATCH</strong>
              <span>SAT &amp; SUN<br>10:00 AM – 02:00 PM</span>
            </div>
          </div>
        </div>

        <div class="admission-popup-bottom">
          <div class="admission-who">
            <div class="admission-who-icon" aria-hidden="true">♙</div>
            <div>
              <strong>Who Can Join?</strong>
              <p>
                Students, job seekers, professionals and anyone who wants to
                learn in-demand digital skills.
              </p>
            </div>
          </div>

          <a href="admissions.html" class="popup-apply-btn">APPLY NOW →</a>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML('beforeend', popupMarkup);

  const popup = document.getElementById('admissionPopup');
  const closeButton = document.getElementById('closeAdmissionPopup');

  if (!popup || !closeButton) {
    return;
  }

  const closePopup = () => popup.classList.remove('show');


  window.setTimeout(() => {
    popup.classList.add('show');
    closeButton.focus();
  }, 1000);

  closeButton.addEventListener('click', closePopup);
  popup.addEventListener('click', (event) => {
    if (event.target === popup) {
      closePopup();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closePopup();
    }
  });
}

function initialiseWebsite() {
  initialiseActiveNavigation();
  initialiseMobileNavigation();
  initialiseBackToTopButton();
  initialiseAdmissionPopup();
  addPortfolioDisclosure();
  initialisePrototypeForm(
    KBIT.selectors.admissionForm,
    KBIT.messages.admissionSuccess
  );
  initialisePrototypeForm(
    KBIT.selectors.contactForm,
    KBIT.messages.contactSuccess
  );
}

document.addEventListener('DOMContentLoaded', initialiseWebsite);
