



/*====================================================
--------------Slider Code ( home Slider ) --------------------
=========================================================*/

class HeaderSlider extends HTMLElement {
  connectedCallback() {
    const desktopSlides = parseInt(this.dataset.desktopSlides) || 2;
    const mobileSlides = parseInt(this.dataset.mobileSlides) || 1;

    const showNavigation = this.dataset.navigation === "true";
    const isAutoplay = this.dataset.autoplay === "true";
    const autoplayDelay = parseInt(this.dataset.autoplayDelay) || 3000;

    const showPagination = this.dataset.pagination === "true";

    const swiperContainer = this.querySelector(".swiper");

    if (!swiperContainer) return;

    const swiperOptions = {
      loop: true,
      slidesPerView: mobileSlides,
      spaceBetween: 15,
      breakpoints: {
        768: {
          slidesPerView: desktopSlides,
        },
      },
    };

    if (isAutoplay) {
      swiperOptions.autoplay = {
        delay: autoplayDelay,
        disableOnInteraction: false,
      };
    } else {
      swiperOptions.autoplay = false;
    }

    if (showNavigation) {
      swiperOptions.navigation = {
        nextEl: this.querySelector(".swipercustom-button-next"),
        prevEl: this.querySelector(".swipercustom-button-prev"),
      };
    }

    if (showPagination) {
      swiperOptions.pagination = {
        el: this.querySelector(".swipercustom-pagination"),
        clickable: true,
      };
    }

    this.swiper = new Swiper(swiperContainer, swiperOptions);
  }

  disconnectedCallback() {
    if (this.swiper) {
      this.swiper.destroy();
    }
  }
}

customElements.define("header-slider", HeaderSlider);



/*====================================================
--------------Accordion Code Here --------------------
=========================================================*/


class Accordion extends HTMLElement {
  constructor() {
    super();
    
    // Header ebong Content area select korchi (je gulo liquid theke ashche)
    const header = this.querySelector('.accordion-header-slot');
    const content = this.querySelector('.accordion-content-slot');
    
    if (header && content) {
      // Shuru te content lookiye rakhchi
      content.style.maxHeight = '0px';
      content.style.overflow = 'hidden';
      content.style.transition = 'max-height 0.3s ease-out, padding 0.3s ease';
      
      // Pointer cursor design manual CSS-e na kore JS-e active korlam
      header.style.cursor = 'pointer';

      header.addEventListener('click', () => {
        this.classList.toggle('active');
        
        // Open/Close logic animation shoho
        if (this.classList.contains('active')) {
          content.style.maxHeight = content.scrollHeight + 'px';
          header.querySelector('svg').style.transform = 'rotate(45deg)'; 
        } else {
          content.style.maxHeight = '0px';
          header.querySelector('svg').style.transform = 'rotate(0deg)';
        }
      });
    }
  }
}

// Element Register kora
if (!customElements.get('collapsable-accordion')) {
  customElements.define('collapsable-accordion', Accordion);
}
