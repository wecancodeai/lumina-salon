// Lumina Salon - Interactive behaviors

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const bookButtons = document.querySelectorAll('[data-action="book"]');
  const bookingModal = document.getElementById('booking-modal');
  const bookingForm = document.getElementById('booking-form');
  const modalClose = document.getElementById('modal-close');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const successState = document.getElementById('booking-success');

  // Gallery elements
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  // Gallery image sources (in display order)
  const galleryImages = [
    'images/gallery-01.jpg',
    'images/gallery-02.jpg',
    'images/gallery-03.jpg',
    'images/gallery-04.jpg',
    'images/gallery-05.jpg',
    'images/gallery-06.jpg',
    'images/gallery-07.jpg',
    'images/gallery-08.jpg'
  ];
  let currentGalleryIndex = 0;

  // ===== MOBILE MENU =====
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        mobileMenu.classList.add('mobile-nav');
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
      } else {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-nav');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileMenu.classList.remove('mobile-nav');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ===== SMOOTH SCROLL FOR NAV LINKS =====
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const navHeight = 80;
          const elementPosition = target.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.scrollY - navHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // ===== BOOKING MODAL =====
  function openBookingModal() {
    if (!bookingModal) return;
    
    bookingModal.classList.remove('hidden');
    bookingModal.classList.add('flex');
    
    // Reset to form state if previously submitted
    if (bookingForm && successState) {
      bookingForm.classList.remove('hidden');
      successState.classList.add('hidden');
      bookingForm.reset();
    }
    
    // Focus first field
    setTimeout(() => {
      const firstInput = bookingModal.querySelector('input, select');
      if (firstInput) firstInput.focus();
    }, 180);
  }

  function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('flex');
    bookingModal.classList.add('hidden');
  }

  // Open modal from any book button
  bookButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  // Close handlers
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeBookingModal);

  // ESC key closes modal + lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!lightbox.classList.contains('hidden') && !lightbox.classList.contains('flex')) {
        // lightbox uses different classes
      }
      if (bookingModal && bookingModal.classList.contains('flex')) {
        closeBookingModal();
      } else if (lightbox && !lightbox.classList.contains('hidden')) {
        closeLightbox();
      }
    }

    if (e.key === 'ArrowLeft' && lightbox && !lightbox.classList.contains('hidden')) {
      showPrevGalleryImage();
    }
    if (e.key === 'ArrowRight' && lightbox && !lightbox.classList.contains('hidden')) {
      showNextGalleryImage();
    }
  });

  // Booking form submission (fake)
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple validation
      const name = bookingForm.querySelector('#name').value.trim();
      const email = bookingForm.querySelector('#email').value.trim();
      if (!name || !email) {
        alert('Please provide your name and email.');
        return;
      }

      // Simulate network request
      const submitBtn = bookingForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.textContent : '';
      
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Requesting...';
      }

      setTimeout(() => {
        if (bookingForm && successState) {
          bookingForm.classList.add('hidden');
          successState.classList.remove('hidden');
        }
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      }, 650);
    });
  }

  // Close success and modal
  const closeSuccessBtn = document.getElementById('close-success');
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      closeBookingModal();
    });
  }

  // ===== GALLERY LIGHTBOX =====
  function openLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    currentGalleryIndex = index;
    updateLightboxImage();
    lightbox.classList.remove('hidden');
    lightbox.classList.add('flex');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('flex');
    lightbox.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function updateLightboxImage() {
    if (!lightboxImg || !lightboxCounter) return;
    lightboxImg.src = galleryImages[currentGalleryIndex];
    lightboxCounter.textContent = `${currentGalleryIndex + 1} / ${galleryImages.length}`;
  }

  function showPrevGalleryImage() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    updateLightboxImage();
  }

  function showNextGalleryImage() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    updateLightboxImage();
  }

  // Attach gallery click handlers
  galleryItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openLightbox(index);
    });
  });

  // Lightbox controls
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    // Click on backdrop (not image) closes
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }
  if (lightboxPrev) lightboxPrev.addEventListener('click', showPrevGalleryImage);
  if (lightboxNext) lightboxNext.addEventListener('click', showNextGalleryImage);

  // Bonus: keyboard hint for lightbox already handled above

  // Optional: Preload first few gallery images for snappier UX
  galleryImages.slice(0, 3).forEach(src => {
    const img = new Image();
    img.src = src;
  });

  // Accessibility: allow Enter/Space on gallery items if focused via keyboard
  galleryItems.forEach((item, index) => {
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `View gallery image ${index + 1}`);
    
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(index);
      }
    });
  });

  // Make "Book Now" buttons in nav and hero work (they already have data-action)
  console.log('%c[Lumina Salon] Static site initialized successfully.', 'color:#666');
});