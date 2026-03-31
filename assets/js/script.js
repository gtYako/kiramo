document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuBtn");
    const sideMenu = document.getElementById("sideMenu");
    const closeMenu = document.getElementById("closeMenu");
    
    if(menuBtn) {
        menuBtn.addEventListener("click", () => {
            sideMenu.classList.add("open");
        });
    }

    if(closeMenu) {
        closeMenu.addEventListener("click", () => {
            sideMenu.classList.remove("open");
        });
    }

    const observerOption = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, observerOption);
    
    document.querySelectorAll(".slide-up, .fade-in-up").forEach(el => {
        observer.observe(el);
    });

    
    const carousels = document.querySelectorAll('.carousel');
    carousels.forEach(slider => {
        let isDown = false;
        let startX;
        let scrollLeft;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; 
            slider.scrollLeft = scrollLeft - walk;
        });
    });

    
    if (document.querySelector('.media-page')) {
      initMediaSlider();
      initMediaFilters();
    }
});




function initMediaSlider() {
  const track = document.getElementById('bannerTrack');
  const slides = track.querySelectorAll('.banner-slide');
  const prevBtn = document.getElementById('bannerPrev');
  const nextBtn = document.getElementById('bannerNext');
  const dotsContainer = document.getElementById('bannerDots');
  
  if (!track || slides.length === 0) return;

  let currentIndex = 0;
  
  
  slides.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.classList.add('banner-dot');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
  
  function updateSlider() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    const dots = dotsContainer.querySelectorAll('.banner-dot');
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = index;
    updateSlider();
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex > 0) ? currentIndex - 1 : slides.length - 1;
      updateSlider();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
      updateSlider();
    });
  }
  
  
  setInterval(() => {
    currentIndex = (currentIndex < slides.length - 1) ? currentIndex + 1 : 0;
    updateSlider();
  }, 5000);
}


function initMediaFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.blog-card');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      cards.forEach(card => {
        const categoriesStr = card.getAttribute('data-category');
        if (!categoriesStr) return;
        
        const categoriesArray = categoriesStr.split(' ');
        
        if (filterValue === 'all' || categoriesArray.includes(filterValue)) {
          card.classList.remove('hide');
        } else {
          card.classList.add('hide');
        }
      });
    });
  });
}


function openModal(modalId) {
  const overlay = document.getElementById('modalOverlay');
  const modals = document.querySelectorAll('.modal-window');
  
  if(overlay) overlay.classList.add('active');
  
  modals.forEach(m => m.classList.remove('active'));
  const targetModal = document.getElementById(modalId);
  if (targetModal) targetModal.classList.add('active');
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  const modals = document.querySelectorAll('.modal-window');
  
  if (overlay) overlay.classList.remove('active');
  modals.forEach(m => m.classList.remove('active'));
}


document.addEventListener('DOMContentLoaded', () => {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal();
    });
  }
});
