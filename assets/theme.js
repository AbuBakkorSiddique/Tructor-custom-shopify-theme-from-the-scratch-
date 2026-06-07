class HeaderSlider extends HTMLElement {
  connectedCallback() {
    const desktopSlides = parseInt(this.dataset.desktopSlides) || 2;
    const mobileSlides = parseInt(this.dataset.mobileSlides) || 1;
    
    const showNavigation = this.dataset.navigation === "true";
    const isAutoplay = this.dataset.autoplay === "true"; 
    const autoplayDelay = parseInt(this.dataset.autoplayDelay) || 3000;


const showPagination = this.dataset.pagination === "true"; 



    const swiperContainer = this.querySelector('.swiper');
    
    if (!swiperContainer) return;

    const swiperOptions = {
      loop: true,
      slidesPerView: mobileSlides,
      spaceBetween: 15,
      breakpoints: {
        768: {
          slidesPerView: desktopSlides,
        }
      }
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
        nextEl: this.querySelector('.swipercustom-button-next'),
        prevEl: this.querySelector('.swipercustom-button-prev'),
      };
    }

if (showPagination) {
  swiperOptions.pagination = {
    el: this.querySelector('.swipercustom-pagination'),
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

customElements.define('header-slider', HeaderSlider);