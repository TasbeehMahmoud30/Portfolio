var tabs = document.querySelectorAll(".tab-btn");
var cards = document.querySelectorAll(".portfolio-item");

tabs.forEach(function(tab){
  tab.addEventListener("click", function(){
    document.querySelector(".tab-btn.active")
    .classList.remove("active");
    this.classList.add("active");
    var filter = this.dataset.filter;
    cards.forEach(function(card){
      var category = card.querySelector(".card").dataset.category;
      if(filter === "all" || filter === category){
        card.classList.remove("hide");
      }
      else{
        card.classList.add("hide");
      }
    });
  });

});

document.addEventListener("DOMContentLoaded", function () {
  const row = document.getElementById("testimonialRow");
  const items = document.querySelectorAll(".testimonial-item");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("dotsContainer");

  let currentIndex = 0; 
  const totalItems = items.length; 
  const totalDots = 4;

  function createDots() {
    dotsContainer.innerHTML = "";
    for (let i = 0; i < totalDots; i++) {
      const dot = document.createElement("div");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active"); 

      dot.addEventListener("click", () => {
        currentIndex = i;
        updateSlider();
      });
      dotsContainer.appendChild(dot);
    }
  }

  function getItemsPerPage() {
    if (window.innerWidth >= 1200) return 3;
    if (window.innerWidth >= 768) return 2;
    return 1;
  }

  function updateSlider() {
    const itemWidth = items[0].getBoundingClientRect().width;
    const computedStyle = window.getComputedStyle(row);
    const gap = parseFloat(computedStyle.gap) || 0;
    const itemsPerPage = getItemsPerPage();
    const maxIndex = totalItems - itemsPerPage; 

    if (currentIndex > maxIndex) currentIndex = maxIndex;
    if (currentIndex < 0) currentIndex = 0;

    const moveAmount = currentIndex * (itemWidth + gap);
    row.style.transform = `translateX(${moveAmount}px)`;

    const dots = dotsContainer.querySelectorAll(".dot");
    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  nextBtn.addEventListener("click", () => {
    const itemsPerPage = getItemsPerPage();
    const maxIndex = totalItems - itemsPerPage; 

    if (currentIndex < maxIndex) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateSlider();
  });

  prevBtn.addEventListener("click", () => {
    const itemsPerPage = getItemsPerPage();
    const maxIndex = totalItems - itemsPerPage;

    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = maxIndex; 
    }
    updateSlider();
  });

  window.addEventListener("resize", () => {
    updateSlider();
  });

  createDots();
  updateSlider();
});


document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".needs-validation");

  if (form) {
    form.addEventListener("submit", function (event) {
      if (!form.checkValidity()) {
        event.preventDefault(); 
        event.stopPropagation();
      }
      form.classList.add("was-validated"); 
    }, false);
  }
});

document.addEventListener("DOMContentLoaded", function () {
  const scrollBtn = document.getElementById("scrollToTopBtn");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      scrollBtn.classList.add("show");
    } else {
      scrollBtn.classList.remove("show");
    }
  });

  scrollBtn.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});



document.addEventListener("DOMContentLoaded", function () {
  const themeToggleBtn = document.getElementById("themeToggleBtn");

  const currentTheme = localStorage.getItem("theme") ? localStorage.getItem("theme") : "dark";

  document.documentElement.setAttribute("data-theme", currentTheme);
  
  if (themeToggleBtn) {
    const themeIcon = themeToggleBtn.querySelector(".theme-icon");
    
    if (themeIcon) {
      if (currentTheme === "light") {
        themeIcon.classList.replace("fa-moon", "fa-sun"); 
      } else {
        themeIcon.classList.replace("fa-sun", "fa-moon"); 
      }
    }

    themeToggleBtn.addEventListener("click", function () {
      const themeIcon = themeToggleBtn.querySelector(".theme-icon");
      const isCurrentlyLight = document.documentElement.getAttribute("data-theme") === "light";
      
      if (isCurrentlyLight) {
        document.documentElement.setAttribute("data-theme", "dark");
        if (themeIcon) themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("theme", "dark");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
        if (themeIcon) themeIcon.classList.replace("fa-moon", "fa-sun"); 
        localStorage.setItem("theme", "light");
      }
    });
  }

  const customizerToggle = document.getElementById('customizer-toggle');
  const appearanceSidebar = document.getElementById('appearance-sidebar');
  const sidebarClose = document.getElementById('sidebar-close');

  if (customizerToggle && appearanceSidebar) {
    customizerToggle.addEventListener('click', () => {
      appearanceSidebar.classList.toggle('open');
    });
  }

  if (sidebarClose && appearanceSidebar) {
    sidebarClose.addEventListener('click', () => {
      appearanceSidebar.classList.remove('open');
    });
  }

  document.addEventListener('click', (e) => {
    if (appearanceSidebar && appearanceSidebar.classList.contains('open')) {
      if (!appearanceSidebar.contains(e.target) && !customizerToggle.contains(e.target)) {
        appearanceSidebar.classList.remove('open');
      }
    }
  });
  const colorDots = document.querySelectorAll('.color-dot');

  colorDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const activeDot = document.querySelector('.color-dot.active');
      if (activeDot) activeDot.classList.remove('active');
      
      dot.classList.add('active');

      const selectedColor = dot.getAttribute('data-color');
      const selectedGradient = dot.getAttribute('data-gradient');
      const selectedAlpha = dot.getAttribute('data-alpha'); 

      applyThemeColor(selectedColor, selectedGradient, selectedAlpha);
    });
  });

  function applyThemeColor(color, gradient, alpha) {
    document.documentElement.style.setProperty('--primary-color', color);
    document.documentElement.style.setProperty('--primary-gradient-90', gradient);
    document.documentElement.style.setProperty('--primary-gradient-120', gradient);
    document.documentElement.style.setProperty('--primary-gradient-to-bottom', gradient);
    document.documentElement.style.setProperty('--primary-alpha-15', alpha); 
    
    localStorage.setItem('theme-color', color);
    localStorage.setItem('theme-gradient', gradient);
    localStorage.setItem('theme-alpha', alpha);
  }

  const fontCards = document.querySelectorAll('.font-card');

  fontCards.forEach(card => {
    card.addEventListener('click', () => {
      const activeFontCard = document.querySelector('.font-card.active');
      if (activeFontCard) activeFontCard.classList.remove('active');
      
      card.classList.add('active'); //

      const selectedFont = card.getAttribute('data-font');
      applyFont(selectedFont);
    });
  });

  function applyFont(fontName) {
    document.documentElement.style.setProperty('--main-font', fontName);
    localStorage.setItem('portfolio-font', fontName);
  }

  const savedColor = localStorage.getItem('theme-color');
  const savedGradient = localStorage.getItem('theme-gradient');
  const savedAlpha = localStorage.getItem('theme-alpha');
  
  if (savedColor && savedGradient && savedAlpha) {
    applyThemeColor(savedColor, savedGradient, savedAlpha);
    
    const activeDot = document.querySelector('.color-dot.active');
    if (activeDot) activeDot.classList.remove('active');
    
    const targetDot = document.querySelector(`.color-dot[data-color="${savedColor}"]`);
    if (targetDot) targetDot.classList.add('active');
  }

  const btnResetAppearance = document.getElementById('btn-reset-appearance');
  if (btnResetAppearance) {
    btnResetAppearance.addEventListener('click', () => {
      localStorage.removeItem('theme-color');
      localStorage.removeItem('theme-gradient');
      localStorage.removeItem('portfolio-font');
      localStorage.removeItem('theme'); 
      
      window.location.reload(); 
    });
  }
});