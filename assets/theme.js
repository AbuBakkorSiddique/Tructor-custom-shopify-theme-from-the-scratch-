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

/*=============================================================
-------------- header content area 
=====================================================================*/

class HeaderContent extends HTMLElement {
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
      autoplay: true,
      slidesPerView: mobileSlides,
      spaceBetween: 15,
      breakpoints: {
        993: {
          slidesPerView: desktopSlides,
        },
        992: {
          slidesPerView: 1,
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
        nextEl: this.querySelector(".swipercustom-C-button-next"),
        prevEl: this.querySelector(".swipercustom-C-button-prev"),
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

customElements.define("header-content", HeaderContent);

/*====================================================
--------------Accordion Code Here --------------------
=========================================================*/

class Accordion extends HTMLElement {
  constructor() {
    super();

    // Header ebong Content area select korchi (je gulo liquid theke ashche)
    const header = this.querySelector(".accordion-header-slot");
    const content = this.querySelector(".accordion-content-slot");

    if (header && content) {
      // Shuru te content lookiye rakhchi
      content.style.maxHeight = "0px";
      content.style.overflow = "hidden";
      content.style.transition = "max-height 0.3s ease-out, padding 0.3s ease";

      // Pointer cursor design manual CSS-e na kore JS-e active korlam
      header.style.cursor = "pointer";

      header.addEventListener("click", () => {
        this.classList.toggle("active");

        // Open/Close logic animation shoho
        if (this.classList.contains("active")) {
          content.style.maxHeight = content.scrollHeight + "px";
          header.querySelector("svg").style.transform = "rotate(45deg)";
        } else {
          content.style.maxHeight = "0px";
          header.querySelector("svg").style.transform = "rotate(0deg)";
        }
      });
    }
  }
}

// Element Register kora
if (!customElements.get("collapsable-accordion")) {
  customElements.define("collapsable-accordion", Accordion);
}

/*====================================
collection carosule 
=====================================*/

class CollectionCarosule extends HTMLElement {
  connectedCallback() {
    const swiperContainer = this.querySelector(".main-swiper-holder");
    const nextBtn = this.querySelector(".custom-swiper-btn-next");
    const prevBtn = this.querySelector(".custom-swiper-btn-prev");

    if (!swiperContainer) return;

    const desktopSlides = parseInt(this.dataset.desktopSlides) || 4;
    const slideGroup = parseInt(this.dataset.slideGroup) || 1;
    const spaceBetweenSlides = parseInt(this.dataset.spaceBetween) || 20;

    this.swiperInstance = new Swiper(swiperContainer, {
      navigation: {
        nextEl: nextBtn,
        prevEl: prevBtn,
      },

      slidesPerView: desktopSlides,
      slidesPerGroup: slideGroup,
      spaceBetween: spaceBetweenSlides,
      speed: 800,
      loop: false,
      watchOverflow: true,

      breakpoints: {
        300: {
          slidesPerView: 2.5,
          slidesPerGroup: 2,
          spaceBetween: 10,
        },
        380: {
          slidesPerView: 3,
          slidesPerGroup: 3,
          spaceBetween: 10,
        },
        480: {
          slidesPerView: 3,
          slidesPerGroup: 3,
          spaceBetween: 10,
        },
        600: {
          slidesPerView: 4,
          slidesPerGroup: 4,
          spaceBetween: 10,
        },
        900: {
          slidesPerView: 5,
          slidesPerGroup: 5,
          spaceBetween: 10,
        },
        1000: {
          slidesPerView: 6,
          slidesPerGroup: 6,
          spaceBetween: 10,
        },
        1150: {
          slidesPerView: 7,
          slidesPerGroup: 7,
          spaceBetween: 10,
        },
        1200: {
          slidesPerView: desktopSlides,
          slidesPerGroup: slideGroup,
          spaceBetween: spaceBetweenSlides,
        },
      },
    });
  }

  disconnectedCallback() {
    if (this.swiperInstance) {
      this.swiperInstance.destroy();
    }
  }
}

if (!customElements.get("collection-carosule")) {
  customElements.define("collection-carosule", CollectionCarosule);
}

/*============================================
  Navigation Bar Search area 
  ============================================*/

/*====================================
   cart page area 
   =====================================*/

class CartItemsList extends HTMLElement {
  constructor() {
    super();

    this.cartChangeUrl =
      ((window.Shopify &&
        window.Shopify.routes &&
        window.Shopify.routes.root) ||
        "/") + "cart/change.js";
  }

  connectedCallback() {
    window.updateCartQuantity = this.updateCartQuantity.bind(this);
    window.removeCartItem = this.removeCartItem.bind(this);
  }

  updateCartQuantity(lineKey, newQuantity) {
    const qty = parseInt(newQuantity, 10);
    if (isNaN(qty) || qty < 1) return;

    this.sendCartRequest(lineKey, qty);
  }

  removeCartItem(lineKey) {
    this.sendCartRequest(lineKey, 0);
  }

  sendCartRequest(lineKey, quantity) {
    this.style.pointerEvents = "none";
    this.style.opacity = "0.6";

    const payload = {
      id: lineKey,
      quantity: quantity,
    };

    fetch(this.cartChangeUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    })
      .then((response) => {
        if (!response.ok) throw new Error("Cart network response failed");
        return response.json();
      })
      .then((cart) => {
        console.log("Shopify Cart State Updated:", cart);

        window.location.reload();
      })
      .catch((error) => {
        console.error("Cart Dynamic Update Error:", error);

        this.style.pointerEvents = "auto";
        this.style.opacity = "1";
        alert(
          "Could not update cart. Please check your network and try again.",
        );
      });
  }
}

if (!customElements.get("cart-items-list")) {
  customElements.define("cart-items-list", CartItemsList);
}

/*========================================
--------- Product Page Media Gelary =====
=============================================*/
document.addEventListener("DOMContentLoaded", function () {
  const productThumbsSlider = new Swiper(".product-thumbnails-slider", {
    freeMode: true,
    watchSlidesProgress: true,
    observer: true,
    observeParents: true,
    autoHeight: true,

    spaceBetween: 8,
    slidesPerView: 2.5,

    breakpoints: {
      480: {
        slidesPerView: 2.5,
        spaceBetween: 10,
      },

      768: {
        slidesPerView: 4,
        spaceBetween: 12,
      },

      1024: {
        slidesPerView: 6,
        spaceBetween: 15,
      },
      1281: {
        slidesPerView: 2.5,
        spaceBetween: 15,
      },
      1650: {
        slidesPerView: 3,
        spaceBetween: 15,
      },
      2000: {
        slidesPerView: 4,
        spaceBetween: 15,
      },
    },
  });

  const mainProductSlider = new Swiper(".main-product-slider", {
    spaceBetween: 0,
    loop: true,
    navigation: {
      nextEl: ".custom-right",
      prevEl: ".custom-left",
    },
    thumbs: {
      swiper: productThumbsSlider,
    },
    observer: true,
    observeParents: true,
    autoHeight: true,

    breakpoints: {
      768: {},
    },
  });

  window.addEventListener("resize", () => {
    productThumbsSlider.update();
    mainProductSlider.update();
  });

  // fancy box area
  Fancybox.bind('[data-fancybox="product-gallery"]', {
    Infinite: true,
    Images: {
      Panzoom: {
        maxScale: 3,
      },
    },
  });
});

/*===========================================
-------Contact Page menu hide and show logic -----
================================================*/

document.addEventListener("DOMContentLoaded", function () {
  const mobileButton = document.querySelector(
    ".page_main_content_area_SideBar_Area .only_mobile_button",
  );
  const menus = document.querySelectorAll(
    ".page_main_content_area_SideBar_Area .menu",
  );
  const buttonImg = mobileButton ? mobileButton.querySelector("img") : null;

  const expandSrc =
    "https://agrilineproducts.com/static/version1781174293/frontend/AgrilineProducts/default/en_GB/images/svg/expand.svg";
  const collapseSrc =
    "https://agrilineproducts.com/static/version1781174293/frontend/AgrilineProducts/default/en_GB/images/svg/collapse.svg";

  function initMobileMenu() {
    if (window.innerWidth <= 768) {
      if (menus.length > 0) {
        menus.forEach(function (menu) {
          if (menu.style.display !== "block") {
            menu.style.display = "none";
          }
        });
      }
      if (buttonImg && buttonImg.src !== collapseSrc) {
        buttonImg.src = expandSrc;
      }
    } else {
      if (menus.length > 0) {
        menus.forEach(function (menu) {
          menu.style.removeProperty("display");
        });
      }
    }
  }

  initMobileMenu();

  if (mobileButton && menus.length > 0) {
    mobileButton.addEventListener("click", function () {
      if (window.innerWidth <= 768) {
        const isHidden = menus[0].style.display === "none";

        menus.forEach(function (menu) {
          if (isHidden) {
            menu.style.display = "block";
          } else {
            menu.style.display = "none";
          }
        });

        if (buttonImg) {
          if (isHidden) {
            buttonImg.src = collapseSrc;
          } else {
            buttonImg.src = expandSrc;
          }
        }
      }
    });
  }

  window.addEventListener("resize", initMobileMenu);
});

/*=======================================
---- Product page Addons Collapse js 
========================================*/

document.addEventListener("DOMContentLoaded", () => {
  const updownButtonArea = document.querySelector(
    ".product_page_addons_product_updown_button_area",
  );
  const seeAllText = document.querySelector(".see_all_related_addons");
  const hideAllItems = document.querySelector(".hide_realted_items");
  const upButton = document.querySelector(".bi-chevron-double-up");
  const downButton = document.querySelector(".bi-chevron-double-down");
  const addonList = document.querySelector(
    ".product_page_product_addons_upsell_cross_sell .Product_page_addons_parentDiv ul",
  );

  if (upButton) upButton.style.display = "none";
  if (hideAllItems) hideAllItems.style.display = "none";

  if (updownButtonArea && addonList) {
    updownButtonArea.addEventListener("click", () => {
      if (
        addonList.style.overflow === "hidden" ||
        addonList.style.overflow === ""
      ) {
        addonList.style.maxHeight = "none";
        addonList.style.overflow = "auto";

        if (seeAllText) seeAllText.style.display = "none";
        if (downButton) downButton.style.display = "none";

        if (hideAllItems) hideAllItems.style.display = "inline";
        if (upButton) upButton.style.display = "inline";
      } else {
        addonList.style.maxHeight = "150px";
        addonList.style.overflow = "hidden";

        if (seeAllText) seeAllText.style.display = "inline";
        if (downButton) downButton.style.display = "inline";

        if (hideAllItems) hideAllItems.style.display = "none";
        if (upButton) upButton.style.display = "none";
      }
    });
  }
});

/*=============================================
Product Page Delivary Accordion ----------------
=========================================*/

/* --- Reusable Accordion Web Component --- */
class AccordionItem extends HTMLElement {
  constructor() {
    super();

    this.header = this.querySelector('[slot="header"]');
    this.content = this.querySelector('[slot="content"]');
  }

  connectedCallback() {
    if (!this.header || !this.content) return;

    this.header.setAttribute("aria-expanded", "false");
    this.content.style.maxHeight = "0";
    this.content.style.overflow = "hidden";
    this.content.style.transition = "max-height 0.3s ease-out";

    this.header.addEventListener("click", () => this.toggleAccordion());
  }

  toggleAccordion() {
    const isOpen = this.classList.contains("is-open");

    if (isOpen) {
      this.classList.remove("is-open");
      this.header.setAttribute("aria-expanded", "false");
      this.content.style.maxHeight = "0";
    } else {
      this.classList.add("is-open");
      this.header.setAttribute("aria-expanded", "true");

      this.content.style.maxHeight = this.content.scrollHeight + "px";
    }
  }

  disconnectedCallback() {
    if (this.header) {
      this.header.removeEventListener("click", () => this.toggleAccordion());
    }
  }
}

if (!customElements.get("accordion-item")) {
  customElements.define("accordion-item", AccordionItem);
}

/*========================================
------ Product Page world  Delivary Popup ------------
-------------------------------------------*/
document.addEventListener("DOMContentLoaded", () => {
  const worldDelivaryPopups = document.querySelectorAll(
    ".product_badge_area_productPage .world_delivary_popup",
  );
  const worldDelivaryPopups_CloseButton = document.querySelectorAll(
    ".product_page_world_delivary_popup_inner_header span",
  );
  const main_popupDiv = document.querySelectorAll(
    ".product_page_world_delivary_popup",
  );

  main_popupDiv.forEach((popup) => {
    popup.style.display = "none";
  });

  worldDelivaryPopups.forEach((popup_button) => {
    popup_button.addEventListener("click", () => {
      main_popupDiv.forEach((popup) => {
        popup.style.display = "flex";
      });
    });
  });

  worldDelivaryPopups_CloseButton.forEach((close_button) => {
    close_button.addEventListener("click", () => {
      main_popupDiv.forEach((popup) => {
        popup.style.display = "none";
      });
    });
  });
});

/*================================================
---------- Search Result 
=================================================*/
document.addEventListener("DOMContentLoaded", function () {
  // --- 🛠️ 1. SELECTORS (Desktop & Mobile Both) ---
  const searchForms = document.querySelectorAll("#homepage-search-form");
  const searchInputs = document.querySelectorAll("#search-input");
  const Main_Search_parent_container = document.querySelector(
    ".navigationBar_search_content_area",
  );
  const customCloseBtns = document.querySelectorAll(".custom_close_button");
  const search_toggle_on_mobile = document.querySelector(
    ".search_toggle_on_mobile",
  );
  const body = document.body;

  // --- 💻📱 2. HIDE AND SHOW LOGIC ---

  searchInputs.forEach((searchInput) => {
    searchInput.addEventListener("click", () => {
      if (Main_Search_parent_container)
        Main_Search_parent_container.style.display = "grid";
      body.style.overflow = "hidden";
      body.style.height = "100vh";
    });
  });

  customCloseBtns.forEach((customCloseBtn) => {
    customCloseBtn.addEventListener("click", () => {
      if (Main_Search_parent_container)
        Main_Search_parent_container.style.display = "none";
      body.style.overflow = "";
      body.style.height = "";
    });
  });

  if (search_toggle_on_mobile) {
    search_toggle_on_mobile.addEventListener("click", () => {
      body.classList.toggle("search-active");
      if (Main_Search_parent_container)
        Main_Search_parent_container.classList.toggle("show-search");
    });
  }

  // --- 📦 3. DOM ELEMENTS FOR SEARCH & BACKUP ---
  const manufacturersList = document.querySelector(".left_side_menubar ul");
  const productGrid = document.querySelector(".main_products_grid");
  const resultCountSpan = document.querySelector(
    ".search_heading_and_button_area .result",
  );
  const paginationArea = document.querySelector(
    ".search_page_pagination_area_Container",
  );
  const resultOfPagination = document.querySelector(".result_of_pagination");

  const clearSearchBtn = document.querySelector(".search_button");

  const defaultState = {
    products: productGrid ? productGrid.innerHTML : "",
    manufacturers: manufacturersList ? manufacturersList.innerHTML : "",
    count: resultCountSpan ? resultCountSpan.innerHTML : "",
    paginationInfo: resultOfPagination ? resultOfPagination.innerHTML : "",
    paginationLinks: paginationArea ? paginationArea.innerHTML : "",
  };

  // --- 🚀 4. MAIN CLEAR FUNCTION (Reload ছাড়া ক্লিয়ার) ---
  function handleClearSearch(e) {
    if (e) e.preventDefault();

    searchInputs.forEach((searchInput) => {
      if (searchInput) searchInput.value = "";
    });

    if (productGrid) productGrid.innerHTML = defaultState.products;
    if (manufacturersList)
      manufacturersList.innerHTML = defaultState.manufacturers;
    if (resultCountSpan) resultCountSpan.innerHTML = defaultState.count;
    if (resultOfPagination)
      resultOfPagination.innerHTML = defaultState.paginationInfo;
    if (paginationArea) paginationArea.innerHTML = defaultState.paginationLinks;

    if (productGrid) productGrid.style.opacity = "1";

    initPaginationLinks();
    console.log("Search cleared dynamically, default state restored!");
  }

  customCloseBtns.forEach((customCloseBtn) => {
    customCloseBtn.addEventListener("click", handleClearSearch);
  });

  if (clearSearchBtn) {
    clearSearchBtn.removeAttribute("onclick");
    clearSearchBtn.addEventListener("click", handleClearSearch);
  }

  searchForms.forEach((searchForm) => {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const currentInput = this.querySelector('input[type="search"]');
      const query = currentInput ? currentInput.value.trim() : "";
      if (query === "") return;

      searchInputs.forEach((input) => {
        input.value = query;
      });

      const searchUrl = `/search?q=${encodeURIComponent(query)}&type=product&view=ajax`;

      if (productGrid) productGrid.style.opacity = "0.5";

      fetch(searchUrl)
        .then((response) => response.text())
        .then((html) => {
          const parser = new DOMParser();
          const doc = parser.parseFromString(html, "text/html");

          const newProducts = doc.querySelector(".main_products_grid");
          const newManufacturers = doc.querySelector(".left_side_menubar ul");
          const newCount = doc.querySelector(
            ".search_heading_and_button_area .result",
          );
          const newPaginationInfo = doc.querySelector(".result_of_pagination");
          const newPagination = doc.querySelector(
            ".search_page_pagination_area_Container",
          );

          if (newProducts && productGrid) {
            productGrid.innerHTML = newProducts.innerHTML;
          } else if (productGrid) {
            productGrid.innerHTML =
              "<p style='padding:20px;'>No products found matching your search.</p>";
          }

          if (newManufacturers && manufacturersList) {
            manufacturersList.innerHTML = newManufacturers.innerHTML;
          }

          if (newCount && resultCountSpan) {
            resultCountSpan.innerHTML = newCount.innerHTML;
          }

          if (newPaginationInfo && resultOfPagination) {
            resultOfPagination.innerHTML = newPaginationInfo.innerHTML;
          }

          if (newPagination && paginationArea) {
            paginationArea.innerHTML = newPagination.innerHTML;
          } else if (paginationArea) {
            paginationArea.innerHTML = "";
          }

          if (productGrid) productGrid.style.opacity = "1";

          initPaginationLinks();
        })
        .catch((error) => {
          console.error("Error fetching search results:", error);
          if (productGrid) productGrid.style.opacity = "1";
        });
    });
  });

  // --- 📄 6. PAGINATION LOGIC (Unchanged) ---
  function initPaginationLinks() {
    const paginationLinks = document.querySelectorAll(
      ".search_page_pagination_area_Container a",
    );
    paginationLinks.forEach((link) => {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const url = this.getAttribute("href") + "&view=ajax";

        if (productGrid) productGrid.style.opacity = "0.5";

        fetch(url)
          .then((res) => res.text())
          .then((html) => {
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, "text/html");

            if (doc.querySelector(".main_products_grid") && productGrid) {
              productGrid.innerHTML = doc.querySelector(
                ".main_products_grid",
              ).innerHTML;
            }
            if (
              doc.querySelector(".result_of_pagination") &&
              resultOfPagination
            ) {
              resultOfPagination.innerHTML = doc.querySelector(
                ".result_of_pagination",
              ).innerHTML;
            }
            if (
              doc.querySelector(".search_page_pagination_area_Container") &&
              paginationArea
            ) {
              paginationArea.innerHTML = doc.querySelector(
                ".search_page_pagination_area_Container",
              ).innerHTML;
            }
            if (productGrid) productGrid.style.opacity = "1";

            initPaginationLinks();
          });
      });
    });
  }

  initPaginationLinks();
});

/*======================================================
-------- Navigation Bar Popup and hide css -----------
==================================================*/

document.addEventListener("DOMContentLoaded", () => {
  //buttons
  const help_center = document.querySelector(".help_center");
  const trade = document.querySelector(".trade");
  const account = document.querySelector(".account");

  const cart = document.querySelector(".cart");
  const cart_Drawer_close_button = document.querySelector(
    ".cart_Drawer_close_button",
  );
  const language_selector = document.querySelector(".language_selector");
  //containers
  const help_center_Container_Area = document.querySelector(
    ".help_center_Container_Area",
  );
  const trade_Container_Area = document.querySelector(".trade_Container_Area");
  const account_Container_Area = document.querySelector(
    ".account_Container_Area",
  );
  const cart_Container_Area = document.querySelector(".cart_Container_Area");
  const language_selector_Container_Area = document.querySelector(
    ".language_selector_Container_Area",
  );

  // const help_center_Container_Area= document.querySelector('.help_center_Container_Area');

  //overlay

  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );

  // language_selector

  language_selector.addEventListener("click", () => {
    language_selector_Container_Area.classList.add("active");
    fullpage_all_overlay_here.classList.add("active");
    language_selector.classList.add("active");
  });

  //help center
  help_center.addEventListener("click", () => {
    help_center_Container_Area.classList.toggle("active");
    fullpage_all_overlay_here.classList.toggle("active");
    help_center.classList.toggle("active");
  });

  //trade
  trade.addEventListener("click", () => {
    trade_Container_Area.classList.toggle("active");
    fullpage_all_overlay_here.classList.toggle("active");
    trade.classList.toggle("active");
  });
  //account
  account.addEventListener("click", () => {
    account_Container_Area.classList.toggle("active");
    fullpage_all_overlay_here.classList.toggle("active");
    account.classList.toggle("active");
  });

  //cart
  cart.addEventListener("click", () => {
    cart_Container_Area.classList.add("active");
    fullpage_all_overlay_here.classList.add("active");
    cart.classList.add("active");
  });

  cart_Drawer_close_button.addEventListener("click", () => {
    event.stopPropagation();
    cart_Container_Area.classList.remove("active");
    fullpage_all_overlay_here.classList.remove("active");
    cart.classList.remove("active");
  });
});

/*=====================================
------- Cart Drawer css ------------
==================================*/

document.addEventListener("DOMContentLoaded", function () {
  let debounceTimeout;
  document.body.addEventListener("input", function (e) {
    if (e.target.classList.contains("ajax-cart-qty-input")) {
      const input = e.target;
      const itemKey = input.getAttribute("data-item-key");
      const newQty = parseInt(input.value, 10);

      if (isNaN(newQty) || newQty < 0) return;

      clearTimeout(debounceTimeout);
      debounceTimeout = setTimeout(() => {
        updateCartQuantity(itemKey, newQty, input);
      }, 300);
    }
  });

  document.body.addEventListener("click", function (e) {
    const removeBtn = e.target.closest(".ajax-cart-remove-btn");
    if (removeBtn) {
      e.preventDefault();
      const itemKey = removeBtn.getAttribute("data-item-key");

      updateCartQuantity(itemKey, 0, removeBtn);
    }
  });

  function updateCartQuantity(key, quantity, element) {
    const cartContainer = element.closest(".cart_drawer_Container");

    if (cartContainer) cartContainer.style.opacity = "0.5";

    fetch("/cart/change.js", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        id: key,
        quantity: quantity,
      }),
    })
      .then((response) => response.json())
      .then((cart) => {
        if (cartContainer) cartContainer.style.opacity = "1";

        if (quantity === 0) {
          const listItem = element.closest("li");
          if (listItem) listItem.remove();
        } else {
        }

        document.dispatchEvent(
          new CustomEvent("cart:updated", { detail: cart }),
        );
      })
      .catch((error) => {
        console.error("Error updating cart:", error);
        if (cartContainer) cartContainer.style.opacity = "1";
      });
  }
});

/*=========================================================
---- universal Popup Js 
============================================================*/

const universal_popup_close_button = document.querySelectorAll(
  ".universal_popup_close_button",
);
const universal_popup_Container = document.querySelector(
  ".universal_popup_Container",
);

universal_popup_close_button.forEach((element) => {
  element.addEventListener("click", () => {
    universal_popup_Container.classList.remove("active");
  });
});

document.addEventListener("submit", function (e) {
  const formAction = e.target.getAttribute("action");
  if (formAction && formAction.includes("/cart/add")) {
    e.preventDefault();

    const formData = new FormData(e.target);

    fetch("/cart/add.js", {
      method: "POST",
      body: formData,
      headers: {
        "X-Requested-With": "XMLHttpRequest",
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (universal_popup_Container) {
          universal_popup_Container.classList.add("active");
        }

        document.dispatchEvent(
          new CustomEvent("cart:updated", { detail: data }),
        );
      })
      .catch((error) => {
        console.error("Error adding to cart:", error);
      });
  }
});

const originalFetch = window.fetch;
window.fetch = async function (...args) {
  const response = await originalFetch(...args);
  const url = args[0];

  if (typeof url === "string" && url.includes("/cart/add")) {
    setTimeout(() => {
      if (universal_popup_Container) {
        universal_popup_Container.classList.add("active");
      }
    }, 300);
  }
  return response;
};

/*=============================
------- Cart Section Render Depand on the cart.items change 
==============================================*/

document.addEventListener("DOMContentLoaded", () => {
  function updateWholeCartRealtime() {
    fetch("/cart.js")
      .then((response) => response.json())
      .then((cart) => {
        const cartCircle = document.querySelector(
          ".cart_quantity_round_circle",
        );
        if (cartCircle) {
          cartCircle.textContent = cart.item_count;
        }

        const totalPriceArea = document.querySelector(
          ".cart_drawer_total_price_area p:last-child",
        );
        if (totalPriceArea) {
          const formattedPrice = (cart.total_price / 100)
            .toFixed(2)
            .replace(".", ",");
          totalPriceArea.textContent = "€" + formattedPrice;
        }

        fetch(`${window.location.pathname}?sections=navigation_bar`)
          .then((res) => res.json())
          .then((sections) => {
            const sectionId = Object.keys(sections)[0];
            const htmlString = sections[sectionId];

            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlString, "text/html");

            const currentContainer = document.querySelector(
              ".cart_Container_Area.same_Container_Area",
            );
            const newContainer = doc.querySelector(
              ".cart_Container_Area.same_Container_Area",
            );

            if (currentContainer && newContainer) {
              const isActive = currentContainer.classList.contains("active");

              currentContainer.innerHTML = newContainer.innerHTML;

              if (isActive) {
                currentContainer.classList.add("active");
              }

              rebindCartEvents();
            }
          });
      })
      .catch((error) => console.error("Realtime Cart Error:", error));
  }

  document.addEventListener("submit", function (e) {
    const form = e.target;
    if (
      form.action &&
      (form.action.includes("/cart/add") ||
        form.getAttribute("action")?.includes("/cart/add"))
    ) {
      setTimeout(() => {
        updateWholeCartRealtime();
      }, 400);
    }
  });

  const originalFetch = window.fetch;
  window.fetch = async function (...args) {
    const response = await originalFetch.apply(this, args);
    const url = args[0];
    if (
      typeof url === "string" &&
      (url.includes("/cart/add") ||
        url.includes("/cart/change") ||
        url.includes("/cart/update") ||
        url.includes("/cart/clear"))
    ) {
      if (response.ok) {
        setTimeout(() => {
          updateWholeCartRealtime();
        }, 300);
      }
    }
    return response;
  };

  function rebindCartEvents() {
    const closeBtn = document.querySelector(".cart_Drawer_close_button");
    if (closeBtn) {
      closeBtn.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        const container = document.querySelector(
          ".cart_Container_Area.same_Container_Area",
        );
        const fullpage_all_overlay_here = document.querySelector(
          ".fullpage_all_overlay_here",
        );
        if (container) {
          container.classList.remove("active");
          fullpage_all_overlay_here.classList.remove("active");
        }
      });
    }

    document.querySelectorAll(".ajax-cart-remove-btn").forEach((btn) => {
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        const itemKey = this.getAttribute("data-item-key");
        updateCartQuantity(itemKey, 0);
      });
    });

    document.querySelectorAll(".ajax-cart-qty-input").forEach((input) => {
      input.addEventListener("change", function () {
        const itemKey = this.getAttribute("data-item-key");
        const newQty = parseInt(this.value);
        if (newQty >= 0) {
          updateCartQuantity(itemKey, newQty);
        }
      });
    });
  }

  function updateCartQuantity(key, quantity) {
    fetch("/cart/change.js", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: key, quantity: quantity }),
    })
      .then((res) => res.json())
      .then((cart) => {
        updateWholeCartRealtime();
      })
      .catch((err) => console.error("Cart API error:", err));
  }

  rebindCartEvents();
});

/*==============================================
---------- MObile Navigation bar ---------------
===============================================*/

document.addEventListener("DOMContentLoaded", () => {
  const mobile_menu_three_Dot = document.querySelector(
    ".mobile_menu_three_Dot",
  );
  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );

  const mobileMenuContainer = document.querySelector(
    ".mobile_menuBar_Container",
  );

  if (mobile_menu_three_Dot && fullpage_all_overlay_here) {
    mobile_menu_three_Dot.addEventListener("click", (e) => {
      e.stopPropagation();

      mobile_menu_three_Dot.classList.toggle("active");
      fullpage_all_overlay_here.classList.toggle("active");

      mobileMenuContainer.classList.toggle("active");
    });
  }
});

/*=======================================
------------------ Languate Selector 
==========================================*/

document.addEventListener("DOMContentLoaded", function () {
  const langSelectorBtn = document.getElementById("langSelectorBtn");
  const langPopup = document.getElementById("langPopup");
  const closeLangBtn = document.getElementById("closeLangBtn");
  const langItems = document.querySelectorAll(".lang-item");
  const localeInput = document.getElementById("LocaleCodeInput");
  const langForm = document.getElementById("LanguageForm");
  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );

  langSelectorBtn.addEventListener("click", function (e) {
    if (
      !langPopup.contains(e.target) ||
      e.target === closeLangBtn ||
      closeLangBtn.contains(e.target)
    ) {
      langPopup.style.display = "block";
    }
  });

  closeLangBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    fullpage_all_overlay_here.classList.remove("active");
    langSelectorBtn.classList.remove("active");
    langPopup.style.display = "none";
  });

  langItems.forEach((item) => {
    item.addEventListener("click", function (e) {
      e.stopPropagation();
      const selectedLang = this.getAttribute("data-value");
      localeInput.value = selectedLang;
      langForm.submit();
    });
  });
});

/*==========================================
Nav Bar Under Navigation bar 
=================================================*/

document.addEventListener("DOMContentLoaded", function () {
  const heading_collapse_first = document.querySelector(
    ".nav_section_firstDIV .heading_collapse_first",
  );
  const heading_collapse_second = document.querySelector(
    ".nav_section_firstDIV .heading_collapse_second",
  );
  const accessories_menu = document.querySelector(
    ".nav_section_firstDIV_menu_Container .accessories_menu",
  );
  const tractor_parts_menu = document.querySelector(
    ".nav_section_firstDIV_menu_Container .tractor_parts_menu",
  );
  const accessories_ALL_BUTTON = document.querySelector(
    ".nav_section_firstDIV_menu_Container .accessories_ALL_BUTTON",
  );
  const tractor_parts_ALL_BUTTON = document.querySelector(
    ".nav_section_firstDIV_menu_Container .tractor_parts_ALL_BUTTON",
  );
  const nav_section_firstDIV_menu_Container = document.querySelector(
    ".nav_section_firstDIV_menu_Container",
  );
  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );

  //accessories
  heading_collapse_first.addEventListener("click", () => {
    heading_collapse_first.classList.toggle("active");
    accessories_menu.classList.toggle("active");
    accessories_ALL_BUTTON.classList.toggle("active");
    nav_section_firstDIV_menu_Container.classList.toggle("active");
    fullpage_all_overlay_here.classList.toggle("active");
  });

  // tractor parts
  heading_collapse_second.addEventListener("click", () => {
    heading_collapse_second.classList.toggle("active");
    tractor_parts_menu.classList.toggle("active");
    tractor_parts_ALL_BUTTON.classList.toggle("active");
    nav_section_firstDIV_menu_Container.classList.toggle("active");
    fullpage_all_overlay_here.classList.toggle("active");
  });
});

/*=================================
-------- Nav Search Area 
================================*/

document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("Nav_section-search-form");
  const searchInput = document.getElementById("Nav_seciton_search_form");
  const resultsContainer = document.querySelector(
    ".nav_section_secondDIv_Search_Result_showing",
  );
  const resultsList = document.getElementById("search-results-list");
  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );
  const second_DIV = document.querySelector(
    ".nav_section__content .nav_section_secondDIv",
  );

  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      e.preventDefault();
    });
  }

  if (searchInput && resultsList) {
    searchInput.addEventListener("input", function () {
      const query = this.value.trim();

      if (!query || query.length === 0) {
        resultsContainer.style.display = "none";
        fullpage_all_overlay_here.classList.remove("active");
        second_DIV.classList.remove("active");
        resultsList.innerHTML = "";
        return;
      }

      if (query.length >= 3) {
        const url = `/search/suggest.json?q=${encodeURIComponent(query)}&resources[type]=product&resources[limit]=6`;

        fetch(url)
          .then((response) => response.json())
          .then((data) => {
            if (searchInput.value.trim() === "") {
              resultsContainer.style.display = "none";

              resultsList.innerHTML = "";
              return;
            }

            const products = data.resources.results.products;

            resultsList.innerHTML = "";
            resultsContainer.style.display = "block";
            fullpage_all_overlay_here.classList.add("active");
            second_DIV.classList.add("active");

            if (products && products.length > 0) {
              products.forEach((product) => {
                resultsList.innerHTML += `
                  <li>
                    <a href="${product.url}" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: inherit;">
                      <span class="product-title" style="display: block; font-weight: 500;">${product.title}</span>
                    </a>
                  </li>
                `;
              });
            } else {
              resultsList.innerHTML =
                '<li style="padding: 10px; color: #888;">No products found</li>';
            }
          })
          .catch((error) => {
            console.error("Error fetching search results:", error);
          });
      } else {
        resultsContainer.style.display = "none";
      }
    });

    document.addEventListener("click", function (e) {
      if (
        !searchInput.contains(e.target) &&
        !resultsContainer.contains(e.target)
      ) {
        resultsContainer.style.display = "none";
      }
    });
  }
});

/*===========================================
 ------------- Collection Page Search Bar 
 ================================================*/

/*==================================================
 ------------- Collection Page Search Bar 
 ===================================================*/
document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.querySelector(
    ".collection_page_Search_Bar_for_Searching_collection #Collection_section_search-form",
  );
  const searchInput = document.querySelector("#Collection_section_search_form");
  const resultsContainer = document.querySelector(
    ".collection_main_two_secondDIv_Search_Result_showing",
  );
  const resultsList = document.querySelector(
    "#collection_main_two_search-results-list",
  );
  const collection_page_Search_Bar_for_Searching_collection =
    document.querySelector(
      ".collection_page_Search_Bar_for_Searching_collection",
    );
  const fullpage_all_overlay_here = document.querySelector(
    ".fullpage_all_overlay_here",
  );



  if (!searchForm || !searchInput || !resultsContainer || !resultsList) return;

  function closeSearchAndOverlay() {
    resultsContainer.classList.remove("active");
    resultsList.innerHTML = "";
    if (fullpage_all_overlay_here) {
      fullpage_all_overlay_here.classList.remove("active");
      collection_page_Search_Bar_for_Searching_collection.classList.remove(
        "active",
      );
    }
  }


  // close button 



  const fetchSuggestions = debounce((searchTerm) => {
    if (searchInput.value.trim().length < 1) {
      closeSearchAndOverlay();
      return;
    }

    const searchUrl = `/search/suggest.json?q=${encodeURIComponent(searchTerm)}&resources[type]=product,collection&resources[limit]=5`;

    fetch(searchUrl)
      .then((response) => response.json())
      .then((data) => {
        if (searchInput.value.trim().length < 1) {
          closeSearchAndOverlay();
          return;
        }

        const products = data.resources.results.products || [];
        const collections = data.resources.results.collections || [];

        resultsList.innerHTML = "";

        if (products.length === 0 && collections.length === 0) {
          resultsList.innerHTML = `<li><span style="font-size:14px; color:#666;">No results found</span></li>`;
          resultsContainer.classList.add("active");
          fullpage_all_overlay_here.classList.add("active");
          collection_page_Search_Bar_for_Searching_collection.classList.toggle(
            "active",
          );
          return;
        }

        collections.forEach((collection) => {
          const li = document.createElement("li");
          li.innerHTML = `<a href="${collection.url}"><strong>Collection > </strong> ${collection.title}</a>`;
          resultsList.appendChild(li);
        });

        resultsContainer.classList.add("active");

        fullpage_all_overlay_here.classList.add("active");
        collection_page_Search_Bar_for_Searching_collection.classList.toggle(
          "active",
        );
      })
      .catch((error) => {
        console.error("Error fetching search suggestions:", error);
      });
  }, 250);

  searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.trim();

    if (searchTerm.length >= 1) {
      fetchSuggestions(searchTerm);
    }
  });


searchInput.addEventListener('search', () => {
  if (searchInput.value.trim().length === 0) {
    closeSearchAndOverlay();
  }
});



  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
  });

  function debounce(func, wait) {
    let timeout;
    return function (...args) {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  }
});


/*============================================
---------- URL Traker 
====================================================*/


if (!customElements.get('url-tracker')) {
  class UrlTracker extends HTMLElement {
    constructor() {
      super();
      this.storageKey = 'shopify_user_history';
      this.renderTarget = this.querySelector('[data-tracker-render]');
    }

    connectedCallback() {
      this.currentTitle = this.getAttribute('data-current-title');
      this.currentUrl = this.getAttribute('data-current-url');
      this.isHome = this.getAttribute('data-is-home') === 'true';

      this.initTracker();
    }

    initTracker() {
      let history = this.getHistory();

      if (this.isHome) {
        // If user lands on home page, reset the stack to just home
        history = [{ title: this.currentTitle, url: this.currentUrl }];
      } else {
        // Find if current URL already exists in history stack
        const existingIndex = history.findIndex(item => item.url === this.currentUrl);

        if (existingIndex !== -1) {
          // If user navigated backward or clicked an existing crumb, slice the future history
          history = history.slice(0, existingIndex + 1);
        } else {
          // Add new page to stack
          history.push({ title: this.currentTitle, url: this.currentUrl });
        }
      }

      this.saveHistory(history);
      this.render(history);
    }

    getHistory() {
      try {
        const stored = sessionStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [{ title: 'Home', url: '/' }];
      } catch (e) {
        return [{ title: 'Home', url: '/' }];
      }
    }

    saveHistory(history) {
      try {
        sessionStorage.setItem(this.storageKey, JSON.stringify(history));
      } catch (e) {
        console.error('Failed to save navigation history', e);
      }
    }

    render(history) {
      if (!this.renderTarget) return;

      const fragment = document.createDocumentFragment();

      history.forEach((item, index) => {
        const isLast = index === history.length - 1;

        if (isLast) {
          const currentSpan = document.createElement('span');
          currentSpan.className = 'breadcrumb-tracker__current';
          currentSpan.textContent = item.title;
          fragment.appendChild(currentSpan);
        } else {
          const anchor = document.createElement('a');
          anchor.href = item.url;
          anchor.textContent = item.title;
          fragment.appendChild(anchor);

          const separator = document.createElement('span');
          separator.className = 'breadcrumb-tracker__separator';
          separator.innerHTML = ' &gt; ';
          fragment.appendChild(separator);
        }
      });

      this.renderTarget.innerHTML = '';
      this.renderTarget.appendChild(fragment);
    }
  }

  customElements.define('url-tracker', UrlTracker);
}