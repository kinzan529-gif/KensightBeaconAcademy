// ===============================
// KBIT WEBSITE - SHARED HEADER
// ===============================

const header = `
<header class="header">
  <div class="container navbar">

    <!-- LOGO / BRAND -->
    <a class="brand" href="index.html">
      <img
        class="brand-logo"
        src="images/logo (1).png"
        alt="KBIT Logo"
      >

      <div class="brand-text">
        <strong>KENSIGHT BEACON</strong>
        <span>INSTITUTE OF TECHNOLOGY</span>
      </div>
    </a>

    <!-- MOBILE MENU BUTTON -->
    <button
      class="mobile-toggle"
      id="mobileToggle"
      type="button"
      aria-label="Open Menu"
    >
      ☰
    </button>

    <!-- NAVIGATION -->
    <ul class="nav-links" id="navLinks">

      <li>
        <a href="index.html">Home</a>
      </li>

      <li>
        <a href="about.html">About KBIT</a>
      </li>

      <li>
        <a href="courses.html">Courses</a>
      </li>

      <li>
        <a href="admissions.html">Admissions</a>
      </li>

      <li>
        <a href="why-kbit.html">Why KBIT</a>
      </li>

      <li>
        <a href="contact.html">Contact</a>
      </li>

    </ul>

    <!-- APPLY BUTTON -->
    <a
      class="btn btn-gold nav-apply"
      href="admissions.html"
    >
      APPLY NOW
    </a>

  </div>
</header>
`;


// ===============================
// KBIT WEBSITE - SHARED FOOTER
// ===============================

const footer = `
<footer class="footer">

  <div class="container footer-grid">

    <!-- BRAND -->
    <div>
      <img
        src="images/logo (1).png"
        alt="KBIT Logo"
        style="width:90px; margin-bottom:15px;"
      >

      <h3>
        Kensight Beacon Institute of Technology
      </h3>

      <p>
        Guiding Innovation.<br>
        Empowering Futures.
      </p>
    </div>


    <!-- QUICK LINKS -->
    <div>

      <h3>Quick Links</h3>

      <a href="index.html">Home</a>
      <a href="about.html">About KBIT</a>
      <a href="courses.html">Courses</a>
      <a href="admissions.html">Admissions</a>
      <a href="why-kbit.html">Why KBIT</a>
      <a href="contact.html">Contact Us</a>

    </div>


    <!-- COURSES -->
    <div>

      <h3>Our Courses</h3>

      <a href="courses.html">Office Automation</a>
      <a href="courses.html">Graphic Designing</a>
      <a href="courses.html">Web Development</a>
      <a href="courses.html">Digital Marketing</a>
      <a href="courses.html">Python Programming</a>
      <a href="courses.html">View All Courses</a>

    </div>


    <!-- CONTACT -->
    <div>

      <h3>Get In Touch</h3>

      <p>
        📞 0301-9576141
      </p>

      <p>
        📍 Fateh Jang, Attock,<br>
        Punjab, Pakistan
      </p>

      <p>
        ✉ info@kbit.edu.pk
      </p>

    </div>

  </div>


  <div class="container copyright">

    © 2026 Kensight Beacon Institute of Technology
    (KBIT). All Rights Reserved.

  </div>

</footer>
`;


// ===============================
// INSERT HEADER
// ===============================

const headerContainer =
  document.getElementById("site-header");

if (headerContainer) {
  headerContainer.innerHTML = header;
}


// ===============================
// INSERT FOOTER
// ===============================

const footerContainer =
  document.getElementById("site-footer");

if (footerContainer) {
  footerContainer.innerHTML = footer;
}


// ===============================
// MOBILE NAVIGATION
// ===============================

const mobileToggle =
  document.getElementById("mobileToggle");

const navLinks =
  document.getElementById("navLinks");

if (mobileToggle && navLinks) {

  mobileToggle.addEventListener("click", function () {

    navLinks.classList.toggle("open");

  });

}


// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

let currentPage =
  window.location.pathname.split("/").pop();

if (!currentPage) {
  currentPage = "index.html";
}

const navigationLinks =
  document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

  const linkPage =
    link.getAttribute("href");

  if (linkPage === currentPage) {

    link.classList.add("active");

  }

});


// ===============================
// ADMISSION FORM
// ===============================

const admissionForm =
  document.getElementById("admissionForm");

if (admissionForm) {

  admissionForm.addEventListener(
    "submit",
    function (event) {

      event.preventDefault();

      if (!admissionForm.checkValidity()) {

        admissionForm.reportValidity();

        return;
      }

      const successMessage =
        document.getElementById(
          "successMessage"
        );

      if (successMessage) {

        successMessage.style.display =
          "block";

        successMessage.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

      }

    }
  );

}


// ===============================
// CONTACT FORM
// ===============================

const contactForm =
  document.getElementById("contactForm");

if (contactForm) {

  contactForm.addEventListener(
    "submit",
    function (event) {

      event.preventDefault();

      if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;
      }

      alert(
        "Thank you! Your message has been received."
      );

      contactForm.reset();

    }
  );

}
/* =========================================================
   KBIT ADMISSION POPUP
   SHOW ONLY ONCE PER WEBSITE VISIT
========================================================= */

document.addEventListener("DOMContentLoaded", function () {

  // Agar popup is visit mein pehle show ho chuka hai,
  // to dobara kisi page par show nahi hoga.
  if (sessionStorage.getItem("kbitAdmissionPopupShown")) {
    return;
  }


  const popupHTML = `
    <div class="admission-popup-overlay" id="admissionPopup">

      <div
        class="admission-popup"
        role="dialog"
        aria-modal="true"
        aria-label="KBIT Admissions Open"
      >

        <!-- CLOSE -->
        <button
          class="admission-popup-close"
          id="closeAdmissionPopup"
          type="button"
          aria-label="Close popup"
        >
          ×
        </button>


        <!-- TOP -->
        <div class="admission-popup-top">

          <h2 class="admission-popup-title">
            ADMISSIONS
            <span>OPEN</span>
          </h2>

          <p class="admission-popup-subtitle">
            LIMITED SEATS — ENROLL NOW!
          </p>

        </div>


        <!-- BATCH TITLE -->
        <div class="admission-batch-label">
          BATCH TIMINGS
        </div>


        <!-- TIMINGS -->
        <div class="admission-timings">

          <div class="admission-time-row">

            <div class="admission-time-icon">☼</div>

            <div>
              <strong>MORNING BATCH</strong>
              <span>08:00 AM – 10:00 AM</span>
            </div>

          </div>


          <div class="admission-time-row">

            <div class="admission-time-icon">◉</div>

            <div>
              <strong>EVENING BATCH</strong>
              <span>03:00 PM – 05:00 PM</span>
            </div>

          </div>


          <div class="admission-time-row">

            <div class="admission-time-icon">☾</div>

            <div>
              <strong>WEEKEND BATCH</strong>

              <span>
                SAT & SUN<br>
                10:00 AM – 02:00 PM
              </span>
            </div>

          </div>

        </div>


        <!-- BOTTOM -->
        <div class="admission-popup-bottom">

          <div class="admission-who">

            <div class="admission-who-icon">
              ♙
            </div>

            <div>

              <strong>Who Can Join?</strong>

              <p>
                Students, job seekers, professionals and anyone
                who wants to learn in-demand digital skills.
              </p>

            </div>

          </div>


          <a
            href="admissions.html"
            class="popup-apply-btn"
          >
            APPLY NOW →
          </a>

        </div>

      </div>

    </div>
  `;


  document.body.insertAdjacentHTML(
    "beforeend",
    popupHTML
  );


  const popup =
    document.getElementById("admissionPopup");

  const closeButton =
    document.getElementById("closeAdmissionPopup");


  // Is visit ke liye mark kar dein ke popup show ho gaya
  sessionStorage.setItem(
    "kbitAdmissionPopupShown",
    "yes"
  );


  // 1 second baad popup show
  setTimeout(function () {
    popup.classList.add("show");
  }, 1000);


  // CROSS BUTTON
  closeButton.addEventListener("click", function () {
    popup.classList.remove("show");
  });


  // DARK BACKGROUND CLICK
  popup.addEventListener("click", function (event) {

    if (event.target === popup) {
      popup.classList.remove("show");
    }

  });


  // ESC KEY
  document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
      popup.classList.remove("show");
    }

  });

});