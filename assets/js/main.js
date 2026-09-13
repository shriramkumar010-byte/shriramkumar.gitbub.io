/*
 * Shriram Kumar - Portfolio JavaScript Logic
 * Theme Manager, Animations, Project Filters, Form Validation
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Theme Toggle System
  initTheme();

  // 2. Active Page Nav Marker
  highlightCurrentPage();

  // 3. Scroll Events (Navbar shrinking + Back to top button)
  initScrollEvents();

  // 4. Scroll Animations (Intersection Observer)
  initScrollAnimations();

  // 5. Project Filters (Only if on projects.html)
  if (document.querySelector('.filter-tabs')) {
    initProjectFilters();
  }

  // 6. Contact Form Validation (Only if on contact.html)
  if (document.getElementById('contactForm')) {
    initContactFormValidation();
  }

  // 7. Skills Bar Animation (Only if on experience.html or resume.html)
  if (document.querySelector('.progress-bar-fill')) {
    initSkillsAnimation();
  }

  // 8. Blog Search (Only if on blog.html)
  if (document.getElementById('blogSearch')) {
    initBlogSearch();
  }

  // 9. Dynamic Copyright Year
  initDynamicYear();
});

/**
 * Dynamic Copyright Year
 */
function initDynamicYear() {
  const currentYear = new Date().getFullYear();
  document.querySelectorAll('#currentYear, .current-year').forEach(el => {
    el.textContent = currentYear;
  });
}

/**
 * Blog Search Functionality
 */
function initBlogSearch() {
  const searchInput = document.getElementById('blogSearch');
  const blogCards = document.querySelectorAll('.col-lg-9 .blog-card');

  if (!searchInput || blogCards.length === 0) return;

  const performFilter = (searchTerm) => {
    searchTerm = searchTerm.toLowerCase().trim();
    blogCards.forEach(card => {
      const title = card.querySelector('.blog-card-title')?.textContent.toLowerCase() || '';
      const excerpt = card.querySelector('.blog-card-excerpt')?.textContent.toLowerCase() || '';
      const tags = card.querySelector('.blog-meta')?.textContent.toLowerCase() || '';

      const textToSearch = title + " " + excerpt + " " + tags;
      const isMatch = !searchTerm || textToSearch.includes(searchTerm);

      // Hide either the grid column or the card itself
      const wrapper = card.closest('.col-md-6, .col-xl-4') || card;

      if (isMatch) {
        wrapper.style.display = '';
      } else {
        wrapper.style.display = 'none';
      }
    });
  };

  searchInput.addEventListener('input', (e) => {
    performFilter(e.target.value);
  });

  // Support clicking on category links and popular tags to instantly filter
  document.querySelectorAll('.blog-cat-link, .tag-cloud-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const text = item.querySelector('span:first-child')
        ? item.querySelector('span:first-child').textContent.replace(/[^\w\s&]/gi, '').trim()
        : item.textContent.trim();
      searchInput.value = text;
      performFilter(text);
      searchInput.focus();
    });
  });
}

/**
 * Theme Manager
 */
function initTheme() {
  // Enforce light theme as default
  document.documentElement.setAttribute('data-bs-theme', 'light');
  localStorage.setItem('theme', 'light');

  const themeToggle = document.getElementById('themeToggle');
  const htmlElement = document.documentElement;

  // Theme Toggle Button click handler
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-bs-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

      setTheme(newTheme);
    });
  }
}

function setTheme(theme) {
  const htmlElement = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');

  htmlElement.setAttribute('data-bs-theme', theme);
  localStorage.setItem('theme', theme);

  if (themeToggle) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
      icon.className = 'bi bi-sun-fill';
    } else {
      icon.className = 'bi bi-moon-fill';
    }
  }
}

// Immediate theme applying (Default Light Theme)
(function applySavedTheme() {
  document.documentElement.setAttribute('data-bs-theme', 'light');
  localStorage.setItem('theme', 'light');
})();

/**
 * Highlight Current Nav Item
 */
function highlightCurrentPage() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

  // Get filename from path
  const pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === pageName || (pageName === 'index.html' && href === './') || (pageName === 'index.html' && href === '')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else {
      link.classList.remove('active');
      link.removeAttribute('aria-current');
    }
  });
}

/**
 * Scroll Event Handlers (Navbar & Back To Top)
 */
function initScrollEvents() {
  const navbar = document.querySelector('.navbar');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    // Navbar shadow on scroll
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Back to top visibility
    if (backToTopBtn) {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  });

  // Back to top click event
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/**
 * Scroll Reveal Animations
 */
function initScrollAnimations() {
  const animElements = document.querySelectorAll('.animate-on-scroll');

  // Immediately animate elements that are already visible in viewport on load
  animElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) {
      el.classList.add('animated');
    }
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animated');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,
      rootMargin: '0px 0px 50px 0px'
    });

    animElements.forEach(el => {
      if (!el.classList.contains('animated')) {
        observer.observe(el);
      }
    });
  } else {
    animElements.forEach(el => el.classList.add('animated'));
  }
}

/**
 * Skills Progress Bar Animation
 */
function initSkillsAnimation() {
  const progressBars = document.querySelectorAll('.progress-bar-fill');

  const animateBarsInContainer = (container) => {
    container.querySelectorAll('.progress-bar-fill').forEach(bar => {
      const targetWidth = bar.getAttribute('data-width');
      if (targetWidth) {
        bar.style.width = targetWidth;
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const targetWidth = bar.getAttribute('data-width');
          bar.style.width = targetWidth;
          observer.unobserve(bar);
        }
      });
    }, {
      threshold: 0.1
    });

    progressBars.forEach(bar => observer.observe(bar));
  } else {
    progressBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width');
    });
  }

  // Ensure bars animate when switching Bootstrap tabs
  document.querySelectorAll('button[data-bs-toggle="tab"]').forEach(tabBtn => {
    tabBtn.addEventListener('shown.bs.tab', (e) => {
      const targetSelector = e.target.getAttribute('data-bs-target');
      if (targetSelector) {
        const pane = document.querySelector(targetSelector);
        if (pane) animateBarsInContainer(pane);
      }
    });
  });
}

/**
 * Project Categorization Filter
 */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active state
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectItems.forEach(item => {
        const categories = (item.getAttribute('data-category') || '').split(' ');
        const isMatch = filterValue === 'all' || categories.includes(filterValue);

        if (isMatch) {
          item.style.display = '';
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
          setTimeout(() => {
            if (item.classList.contains('hidden')) {
              item.style.display = 'none';
            }
          }, 300);
        }
      });
    });
  });
}


/**
 * Contact Form validation with client-side feedbacks
 */
function initContactFormValidation() {
  const form = document.getElementById('contactForm');
  const alertContainer = document.getElementById('alertContainer');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (form.checkValidity()) {
      // Set the dynamic subject line based on user input
      const subjectInput = document.getElementById('msgSubject');
      const hiddenSubject = document.getElementById('hiddenSubject');
      if (subjectInput && hiddenSubject) {
        hiddenSubject.value = "Portfolio Contact: " + subjectInput.value;
      }

      // Change button text to loading state
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
      submitBtn.disabled = true;

      try {
        // Collect form data
        const formData = new FormData(form);

        // Send to FormSubmit API (AJAX)
        const response = await fetch("https://formsubmit.co/ajax/shriramkumar010@gmail.com", {
          method: "POST",
          headers: {
            'Accept': 'application/json'
          },
          body: formData
        });

        if (response.ok) {
          showSuccessFeedback();
          form.reset();
          form.classList.remove('was-validated');
        } else {
          throw new Error('Form submission failed');
        }
      } catch (error) {
        console.error(error);
        if (alertContainer) {
          alertContainer.innerHTML = `
            <div class="alert alert-danger alert-dismissible fade show border-0 shadow-lg" role="alert">
              <strong>Error!</strong> Something went wrong. Please email directly at shriramkumar010@gmail.com.
              <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
          `;
        }
      } finally {
        // Restore button state
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.disabled = false;
      }
    } else {
      form.classList.add('was-validated');
    }
  }, false);
}

function showSuccessFeedback() {
  // Create a bootstrap toast/alert dynamically or trigger success alert modal
  const alertContainer = document.getElementById('alertContainer');
  if (alertContainer) {
    const alertHtml = `
      <div class="alert alert-success alert-dismissible fade show border-0 shadow-lg glass-card" role="alert" style="background: rgba(34, 197, 94, 0.15); border-left: 5px solid #22c55e !important;">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-check-circle-fill text-success fs-4"></i>
          <div>
            <h5 class="alert-heading mb-1 fw-bold text-success">Message Sent Successfully!</h5>
            <p class="mb-0 text-secondary" style="font-size: 0.9rem;">Thank you, Shriram Kumar will get back to you shortly.</p>
          </div>
        </div>
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
      </div>
    `;
    alertContainer.innerHTML = alertHtml;

    // Auto-dismiss alert after 5 seconds
    setTimeout(() => {
      const alertEl = alertContainer.querySelector('.alert');
      if (alertEl) {
        const bsAlert = new bootstrap.Alert(alertEl);
        bsAlert.close();
      }
    }, 6000);
  }
}
