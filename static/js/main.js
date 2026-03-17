(function ($) {
  "use strict";

  const $documentOn = $(document);
  const $windowOn = $(window);

  $documentOn.ready(function () {
    //>> Mobile Menu Js Start <<//
    $("#mobile-menu").meanmenu({
      meanMenuContainer: ".mobile-menu",
      meanScreenWidth: "1199",
      meanExpand: ['<i class="far fa-plus"></i>'],
    });

    $("#mobile-menus").meanmenu({
      meanMenuContainer: ".mobile-menus",
      meanScreenWidth: "1920",
      meanExpand: ['<i class="far fa-plus"></i>'],
    });

    //>> Sidebar Toggle Js Start <<//
    $(".offcanvas__close,.offcanvas__overlay").on("click", function () {
      $(".offcanvas__info").removeClass("info-open");
      $(".offcanvas__overlay").removeClass("overlay-open");
    });
    $(".sidebar__toggle").on("click", function () {
      $(".offcanvas__info").addClass("info-open");
      $(".offcanvas__overlay").addClass("overlay-open");
    });

    //>> Body Overlay Js Start <<//
    $(".body-overlay").on("click", function () {
      $(".offcanvas__area").removeClass("offcanvas-opened");
      $(".df-search-area").removeClass("opened");
      $(".body-overlay").removeClass("opened");
    });

    //>> Sticky Header Js Start <<//
    $windowOn.on("scroll", function () {
      if ($(this).scrollTop() > 250) {
        $("#header-sticky").addClass("sticky");
      } else {
        $("#header-sticky").removeClass("sticky");
      }
    });

    // Cursor movement
    const cursor = document.createElement("div");
    cursor.classList.add("custom-cursor");
    document.body.appendChild(cursor);

    document.addEventListener("mousemove", (e) => {
      cursor.style.left = e.clientX + "px";
      cursor.style.top = e.clientY + "px";
    });

    //>> Video Popup Start <<//
    $(".img-popup").magnificPopup({
      type: "image",
      gallery: {
        enabled: true,
      },
    });

    $(".img-popup2").magnificPopup({
      type: "image",
      gallery: {
        enabled: true,
      },
    });

    $(".video-popup").magnificPopup({
      type: "iframe",
      callbacks: {},
    });

    //>> Counterup Start <<//
    $(".gt-count").counterUp({
      delay: 15,
      time: 4000,
    });

    //>> Wow Animation Start <<//
    new WOW().init();

    //>> Nice Select Start <<//
    if ($(".single-select").length) {
      $(".single-select").niceSelect();
    }

    /* ================================
       Parallaxie Js Start
    ================================ */

    if ($(".parallaxie").length && $(window).width() > 991) {
      if ($(window).width() > 768) {
        $(".parallaxie").parallaxie({
          speed: 0.55,
          offset: 0,
        });
      }
    }

    //>> Game Slider Start <<//
    if ($(".game-slider").length > 0) {
      const gameSlider = new Swiper(".game-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1199: {
            slidesPerView: 3,
          },
          991: {
            slidesPerView: 2.4,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1.5,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Game Slider Start <<//
    if ($(".game-slider-2").length > 0) {
      const gameSlider2 = new Swiper(".game-slider-2", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        pagination: {
          el: ".game-swiper-pagination",
          type: "progressbar",
        },

        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1199: { slidesPerView: 3.9 },
          991: { slidesPerView: 2.4 },
          767: { slidesPerView: 2 },
          575: { slidesPerView: 1.4 },
          0: { slidesPerView: 1.3 },
        },
      });
    }

    //>> Gt Popular Slider Start <<//
    if ($(".gt-popular-slider").length > 0) {
      const gtPopularSlider = new Swiper(".gt-popular-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        pagination: {
          el: ".game-swiper-pagination",
          type: "progressbar",
        },

        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1199: {
            slidesPerView: 3,
          },
          991: {
            slidesPerView: 2,
          },
          767: {
            slidesPerView: 1,
          },
          575: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>>  Testimonial Slider Start <<//
    if ($(".tetsimonial-slider-2").length > 0) {
      const tetsimonialSlider2 = new Swiper(".tetsimonial-slider-2", {
        spaceBetween: 30,
        speed: 1500,
        loop: true,
        slidesPerView: 1,
        effect: "cube",
        grabCursor: true,
        cubeEffect: {
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        },
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        on: {
          init: function () {
            let total = this.slides.length - this.loopedSlides * 2;
            document.querySelector(
              ".testimonial-pagination .total",
            ).textContent = String(total).padStart(2, "0");
            document.querySelector(
              ".testimonial-pagination .current",
            ).textContent = String(this.realIndex + 1).padStart(2, "0");

            document
              .querySelector(".testimonial-pagination .current")
              .classList.add("active");
          },
          slideChange: function () {
            let currentEl = document.querySelector(
              ".testimonial-pagination .current",
            );
            currentEl.textContent = String(this.realIndex + 1).padStart(2, "0");

            currentEl.classList.add("active");
          },
        },
      });
    }

    if ($(".gt-testimonial-slider-4").length > 0) {
      const gtTestimonialSlider4 = new Swiper(".gt-testimonial-slider-4", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1199: {
            slidesPerView: 3,
          },
          991: {
            slidesPerView: 2,
          },
          767: {
            slidesPerView: 1,
          },
          575: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>>  Countdown Time Start <<//
    if ($("#day").length) {
      let targetDate = new Date("2025-12-08T00:00:00").getTime();

      const countdownInterval = setInterval(function () {
        let currentDate = new Date().getTime();
        let remainingTime = targetDate - currentDate;

        if (remainingTime <= 0) {
          clearInterval(countdownInterval);
          $(".gt-coming-soon-time").text("Countdown has ended!");
        } else {
          let days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
          let hours = Math.floor(
            (remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          );
          let minutes = Math.floor(
            (remainingTime % (1000 * 60 * 60)) / (1000 * 60),
          );
          let seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

          $("#day").text(days.toString().padStart(2, "0"));
          $("#hour").text(hours.toString().padStart(2, "0"));
          $("#min").text(minutes.toString().padStart(2, "0"));
          $("#sec").text(seconds.toString().padStart(2, "0"));
        }
      }, 1000);
    }

    //>>  Brand Slider Start <<//
    if ($(".brand-slider").length > 0) {
      const brandSlider = new Swiper(".brand-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1399: {
            slidesPerView: 7,
          },
          1199: {
            slidesPerView: 6,
          },
          991: {
            slidesPerView: 5,
          },
          767: {
            slidesPerView: 4,
          },
          575: {
            slidesPerView: 3,
          },
          400: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 2,
          },
        },
      });
    }

    //>>  Brand Slider Start <<//
    if ($(".brand-slider-2").length > 0) {
      const BrandSlider2 = new Swiper(".brand-slider-2", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1399: {
            slidesPerView: 7,
          },
          1199: {
            slidesPerView: 6,
          },
          991: {
            slidesPerView: 5,
          },
          767: {
            slidesPerView: 4,
          },
          575: {
            slidesPerView: 3,
          },
          400: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 2,
          },
        },
      });
    }

    if ($(".brand-slider-4").length > 0) {
      const BrandSlider4 = new Swiper(".brand-slider-4", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1199: {
            slidesPerView: 6,
          },
          991: {
            slidesPerView: 5,
          },
          767: {
            slidesPerView: 4,
          },
          575: {
            slidesPerView: 3,
          },
          400: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 2,
          },
        },
      });
    }

    //>>  Team Slider Start <<//
    if ($(".team-slider").length > 0) {
      const teamSlider = new Swiper(".team-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1399: {
            slidesPerView: 5,
          },
          1199: {
            slidesPerView: 4,
          },
          991: {
            slidesPerView: 3,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1.5,
          },
          400: {
            slidesPerView: 1.3,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    if ($(".team-slider-2").length > 0) {
      const teamSlider2 = new Swiper(".team-slider-2", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        // autoplay: {
        //     delay: 2000,
        //     disableOnInteraction: false,
        // },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1199: {
            slidesPerView: 4,
          },
          991: {
            slidesPerView: 3,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1.5,
          },
          400: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    if ($(".line-slider").length > 0) {
      const lineSlider = new Swiper(".line-slider", {
        slidesPerView: "auto",
        spaceBetween: 300,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 3000,
        allowTouchMove: false,
        autoplay: {
          delay: 1,
          disableOnInteraction: true,
        },
      });
    }

    if ($(".line-slider2").length > 0) {
      const lineSlider2 = new Swiper(".line-slider2", {
        slidesPerView: "auto",
        spaceBetween: 300,
        freemode: true,
        centeredSlides: true,
        loop: true,
        speed: 3000,
        allowTouchMove: false,
        autoplay: {
          delay: 1,
          disableOnInteraction: true,
        },
      });
    }

    //>>  Team Slider Start <<//
    if ($(".news-slider").length > 0) {
      const newsSlider = new Swiper(".news-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        breakpoints: {
          1399: {
            slidesPerView: 4.6,
          },
          1199: {
            slidesPerView: 4,
          },
          991: {
            slidesPerView: 3,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1.5,
          },
          400: {
            slidesPerView: 1.3,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Card Slider Start <<//
    var CardSliders = [];

    $(".card-slider").each(function (index, element) {
      var swiper = new Swiper(element, {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },
        breakpoints: {
          1399: { slidesPerView: 5 },
          1199: { slidesPerView: 3 },
          991: { slidesPerView: 3 },
          767: { slidesPerView: 2 },
          575: { slidesPerView: 1 },
          0: { slidesPerView: 1.2 },
        },
      });
      CardSliders.push(swiper);
    });

    $('a[data-bs-toggle="tab"]').on("shown.bs.tab", function () {
      CardSliders.forEach(function (slider) {
        slider.update();
        slider.autoplay.start();
      });
    });

    //>> Match Slider Start <<//
    if ($(".match-slider").length > 0) {
      const MatchSlider = new Swiper(".match-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".dot",
          clickable: true,
        },

        breakpoints: {
          1199: {
            slidesPerView: 3,
          },
          991: {
            slidesPerView: 2,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Testimonial Slider Start <<//
    if ($(".testimonial-slider-3").length > 0) {
      const TestimonialSlider3 = new Swiper(".testimonial-slider-3", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1199: {
            slidesPerView: 1,
          },
          991: {
            slidesPerView: 1,
          },
          767: {
            slidesPerView: 1,
          },
          575: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>>  Testimonial Slider Start <<//
    if ($(".tetsimonial-slider-2").length > 0) {
      const tetsimonialSlider2 = new Swiper(".tetsimonial-slider-2", {
        spaceBetween: 30,
        speed: 1500,
        loop: true,
        slidesPerView: 1,
        effect: "cube",
        grabCursor: true,
        cubeEffect: {
          shadow: true,
          slideShadows: true,
          shadowOffset: 20,
          shadowScale: 0.94,
        },
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },

        on: {
          init: function () {
            let total = this.slides.length - this.loopedSlides * 2;
            document.querySelector(
              ".testimonial-pagination .total",
            ).textContent = String(total).padStart(2, "0");
            document.querySelector(
              ".testimonial-pagination .current",
            ).textContent = String(this.realIndex + 1).padStart(2, "0");

            document
              .querySelector(".testimonial-pagination .current")
              .classList.add("active");
          },
          slideChange: function () {
            let currentEl = document.querySelector(
              ".testimonial-pagination .current",
            );
            currentEl.textContent = String(this.realIndex + 1).padStart(2, "0");

            currentEl.classList.add("active");
          },
        },
      });
    }

    //>> Player Slider Start <<//
    if ($(".player-slider").length > 0) {
      const PlayerSlider = new Swiper(".player-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },
        breakpoints: {
          1399: {
            slidesPerView: 5,
          },
          1199: {
            slidesPerView: 3,
          },
          991: {
            slidesPerView: 2,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Gt Instagram Slider Start <<//
    if ($(".instagram-slider").length > 0) {
      const InstagramSlider = new Swiper(".instagram-slider", {
        spaceBetween: 0,
        speed: 1800,
        loop: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1399: {
            slidesPerView: 7,
          },
          1199: {
            slidesPerView: 6,
          },
          991: {
            slidesPerView: 5,
          },
          767: {
            slidesPerView: 4,
          },
          575: {
            slidesPerView: 3,
          },
          475: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Gt Brand Slider Start <<//
    if ($(".brand-slider").length > 0) {
      const BrandSlider = new Swiper(".brand-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1199: {
            slidesPerView: 6,
          },
          991: {
            slidesPerView: 4,
          },
          767: {
            slidesPerView: 3,
          },
          575: {
            slidesPerView: 3,
          },
          0: {
            slidesPerView: 2,
          },
        },
      });
    }

    if ($(".gt-team-slider-3").length > 0) {
      const gtTeamSlider3 = new Swiper(".gt-team-slider-3", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        // centeredSlides: true,
        slidesPerView: 3,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".dot-number",
          clickable: true,
          renderBullet: function (index, className) {
            const dotContent = document.querySelectorAll(
              ".dot-number .dot-num",
            );
            return `
            <span class="${className}">
                ${dotContent[index]?.outerHTML || ""}
            </span>
        `;
          },
        },
        breakpoints: {
          1399: {
            slidesPerView: 6,
          },
          1199: {
            slidesPerView: 5,
          },
          991: {
            slidesPerView: 3,
          },
          767: {
            slidesPerView: 2,
          },
          575: {
            slidesPerView: 2,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Gt-Testimonial-slider Slider Start <<//
    if ($(".gt-testimonial-slider").length > 0) {
      const gtTestimonialSliders = new Swiper(".gt-testimonial-slider", {
        spaceBetween: 30,
        speed: 2000,
        loop: true,
        effect: "cards",
        cardsEffect: {
          perSlideOffset: 8,
          perSlideRotate: 2,
          slideShadows: false,
        },
        grabCursor: true,
        autoplay: {
          delay: 1000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".dot",
          clickable: true,
        },
      });
    }

    //>> Gt-Gallery Slider Start <<//
    if ($(".gt-gallery-slider").length > 0) {
      const gtGallerySlider = new Swiper(".gt-gallery-slider", {
        spaceBetween: 30,
        speed: 1800,
        loop: true,
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },

        breakpoints: {
          1399: {
            slidesPerView: 5,
          },
          1199: {
            slidesPerView: 5,
          },
          991: {
            slidesPerView: 4,
          },
          767: {
            slidesPerView: 3,
          },
          575: {
            slidesPerView: 2,
          },
          475: {
            slidesPerView: 1,
          },
          0: {
            slidesPerView: 1,
          },
        },
      });
    }

    //>> Image Slider Start <<//
    if ($(".hero-image-slider").length > 0) {
      const heroImageSlider = new Swiper(".hero-image-slider", {
        spaceBetween: 30,
        speed: 1300,
        loop: true,
        navigation: {
          nextEl: ".array-prev",
          prevEl: ".array-next",
        },
        pagination: {
          el: ".dot-number",
          clickable: true,
          renderBullet: function (index, className) {
            const dotContent = document.querySelectorAll(
              ".dot-number .dot-num",
            );
            return `
                    <span class="${className}">
                        ${dotContent[index]?.outerHTML || ""}
                    </span>
                `;
          },
        },
        autoplay: {
          delay: 2000,
          disableOnInteraction: false,
        },
      });
    }

    var swiper = new Swiper(".hero-slider", {
      loop: true,
      speed: 1000,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: ".array-prev",
        prevEl: ".array-next",
      },
      pagination: {
        el: ".dot-number",
        clickable: true,
        renderBullet: function (index, className) {
          const dotContent = document.querySelectorAll(".dot-number .dot-num");
          return `
            <span class="${className}">
                ${dotContent[index]?.outerHTML || ""}
            </span>
        `;
        },
      },
      on: {
        init: function () {
          // Initial active animation
          let activeSlide = document.querySelector(
            ".swiper-slide-active .wave-text",
          );
          if (activeSlide) {
            activeSlide.classList.add("active");
          }
        },
        slideChangeTransitionStart: function () {
          document.querySelectorAll(".wave-text").forEach((el) => {
            el.classList.remove("active");
          });
        },
        slideChangeTransitionEnd: function () {
          let activeSlide = document.querySelector(
            ".swiper-slide-active .wave-text",
          );
          if (activeSlide) {
            activeSlide.classList.add("active");
          }
        },
      },
    });

    if ($(".tz-sub-tilte").length) {
      var agtsub = $(".tz-sub-tilte");

      if (agtsub.length == 0) return;
      gsap.registerPlugin(SplitText);
      agtsub.each(function (index, el) {
        el.split = new SplitText(el, {
          type: "lines,words,chars",
          linesClass: "split-line",
        });

        if ($(el).hasClass("tz-sub-anim")) {
          gsap.set(el.split.chars, {
            opacity: 0,
            x: "7",
          });
        }

        el.anim = gsap.to(el.split.chars, {
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "top 60%",
            markers: false,
            scrub: 1,
          },

          x: "0",
          y: "0",
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
        });
      });
    }

    if ($(".tz-itm-title").length) {
      var txtheading = $(".tz-itm-title");

      if (txtheading.length == 0) return;
      gsap.registerPlugin(SplitText);
      txtheading.each(function (index, el) {
        el.split = new SplitText(el, {
          type: "lines,words,chars",
          linesClass: "split-line",
        });

        if ($(el).hasClass("tz-itm-anim")) {
          gsap.set(el.split.chars, {
            opacity: 0.3,
            x: "-7",
          });
        }
        el.anim = gsap.to(el.split.chars, {
          scrollTrigger: {
            trigger: el,
            start: "top 92%",
            end: "top 60%",
            markers: false,
            scrub: 1,
          },

          x: "0",
          y: "0",
          opacity: 1,
          duration: 0.7,
          stagger: 0.2,
        });
      });
    }

    if ($(".tv_hero_title").length) {
      gsap.registerPlugin(SplitText);

      $(".tv_hero_title").each(function () {
        var $el = $(this);

        // Split text
        var split = new SplitText($el, {
          type: "lines,words,chars",
          linesClass: "split-line",
        });

        gsap.set($el, { perspective: 400 });

        // Initial states
        if ($el.hasClass("hero_title_1")) {
          gsap.set(split.chars, {
            x: 100,
            opacity: 0,
          });
        }
        if ($el.hasClass("hero_title_2")) {
          gsap.set(split.chars, {
            y: 100,
            opacity: 0,
          });
        }
        if ($el.hasClass("hero_title_3")) {
          gsap.set(split.chars, {
            y: 100,
            scaleY: 0,
            opacity: 0,
            rotationX: 15,
          });
        }

        // Animation
        gsap.to(split.chars, {
          scrollTrigger: {
            trigger: $el,
            start: "top 90%",
            toggleActions: "play reverse play reverse",
            markers: false,
          },
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          duration: 1,
          stagger: 0.05,
          rotationX: 15,
          delay: 0.1,
          ease: "power3.inOut",
        });
      });
    }

    if (window.matchMedia("(min-width: 1200px)").matches) {
      document.querySelectorAll(".tv-desti-content").forEach((section) => {
        let items = section.querySelectorAll(".tv-desti-item");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: section,
              start: "top 70%",
              toggleActions: "play reverse play reverse",
              markers: false,
            },
          })
          .from(items, {
            xPercent: 70,
            opacity: 0,
            ease: "back.out(2.5)",
            duration: 1,
            stagger: -0.2,
          });
      });
    }

    if ($("#smooth-wrapper").length && $("#smooth-content").length) {
      gsap.registerPlugin(
        ScrollTrigger,
        ScrollSmoother,
        TweenMax,
        ScrollToPlugin,
      );

      gsap.config({
        nullTargetWarn: false,
      });

      let smoother = ScrollSmoother.create({
        smooth: 2,
        effects: true,
        smoothTouch: 0.1,
        normalizeScroll: false,
        ignoreMobileResize: true,
      });
    }

    let tl = gsap.timeline();
    const project_panel = gsap.matchMedia();
    project_panel.add("(min-width: 767px)", () => {
      let otherSections = document.querySelectorAll(".gt-project-panel");
      otherSections.forEach((section, index) => {
        gsap.set(otherSections, {
          scale: 1,
        });
        tl.to(section, {
          scale: 1,
          scrollTrigger: {
            trigger: section,
            pin: section,
            scrub: 1,
            start: "top 100px",
            end: "bottom 82%",
            endTrigger: ".gt-project-area",
            pinSpacing: false,
            markers: false,
          },
        });
      });
    });

    let tl2 = gsap.timeline();
    const project_panel2 = gsap.matchMedia();
    project_panel2.add("(min-width: 767px)", () => {
      let otherSections = document.querySelectorAll(".gt-project-panel2");
      otherSections.forEach((section, index) => {
        gsap.set(otherSections, {
          scale: 1,
        });
        tl.to(section, {
          scale: 1,
          scrollTrigger: {
            trigger: section,
            pin: section,
            scrub: 1,
            start: "top 100px",
            end: "bottom 60%",
            endTrigger: ".gt-project-area2",
            pinSpacing: false,
            markers: false,
          },
        });
      });
    });

    // For each images with class "animate-image" on page
    gsap.utils.toArray(".rotatedscal").forEach((el, index) => {
      let tl3 = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          scrub: 1,
          start: "top 90%",
          end: "buttom 60%",
          toggleActions: "play none none reverse",
          markers: false,
        },
      });

      tl3.set(el, { transformOrigin: "center center" }).from(
        el,
        { opacity: 1, rotateZ: 45, scale: 0.5, y: "+=100" },
        {
          opacity: 1,
          rotateZ: 0,
          scale: 1,
          y: 0,
          duration: 1,
          immediateRender: false,
        },
      );
    });

    let lastTime = 0;
    const throttleDelay = 16;

    window.addEventListener("mousemove", (e) => {
      const now = Date.now();
      // This line will now work correctly
      if (now - lastTime < throttleDelay) return;
      lastTime = now;

      const smoke = document.createElement("div");
      smoke.className = "smoke";

      const randomRotation = Math.random() * 60 - 30;
      smoke.style.left = e.pageX - 20 + "px";
      smoke.style.top = e.pageY - 20 + "px";
      smoke.style.transform = `rotate(${randomRotation}deg)`;

      document.body.appendChild(smoke);

      smoke.addEventListener("animationend", () => {
        smoke.remove();
      });
    });

    // GSAP & ScrollTrigger Register
    gsap.registerPlugin(ScrollTrigger);

    if (document.querySelector("#testimonials")) {
      const testimonialCards = gsap.utils.toArray(".testimonial-sticky-hover");

      gsap.set(testimonialCards, { y: 150, opacity: 0, rotate: 0 });

      let tl = gsap.timeline({
        scrollTrigger: {
          trigger: "#testimonials",
          start: "top top",
          end: () => `+=${testimonialCards.length * 1150}vh`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          markers: false, // dev test করলে true রাখতে পারো
        },
      });

      testimonialCards.forEach((card, i) => {
        let rotation = 0;

        // Index অনুযায়ী rotation control
        if (i === 0) rotation = -5;
        if (i === 1) rotation = 7;
        if (i === 2) rotation = 0;

        tl.to(
          card,
          {
            opacity: 1,
            y: i * 40,
            rotate: rotation,
            ease: "power3.out",
            duration: 0.6,
          },
          i * 0.5,
        ); // stagger delay
      });
    }
  }); // End Document Ready Function

  //>> MouseCursor Start <<//
  if ($(".mouseCursor").length > 0) {
    function itCursor() {
      var myCursor = jQuery(".mouseCursor");
      if (myCursor.length) {
        if ($("body")) {
          const e = document.querySelector(".cursor-inner"),
            t = document.querySelector(".cursor-outer");
          let n,
            i = 0,
            o = !1;
          ((window.onmousemove = function (s) {
            (o ||
              (t.style.transform =
                "translate(" + s.clientX + "px, " + s.clientY + "px)"),
              (e.style.transform =
                "translate(" + s.clientX + "px, " + s.clientY + "px)"),
              (n = s.clientY),
              (i = s.clientX));
          }),
            $("body").on(
              "mouseenter",
              "button, a, .cursor-pointer",
              function () {
                (e.classList.add("cursor-hover"),
                  t.classList.add("cursor-hover"));
              },
            ),
            $("body").on(
              "mouseleave",
              "button, a, .cursor-pointer",
              function () {
                ($(this).is("a", "button") &&
                  $(this).closest(".cursor-pointer").length) ||
                  (e.classList.remove("cursor-hover"),
                  t.classList.remove("cursor-hover"));
              },
            ),
            (e.style.visibility = "visible"),
            (t.style.visibility = "visible"));
        }
      }
    }
    itCursor();
  }

  //>> Search Start <<//
  if ($(".search-toggler").length) {
    $(".search-toggler").on("click", function (e) {
      e.preventDefault();
      $(".search-popup").toggleClass("active");
      $("body").toggleClass("locked");
    });
  }

  // Show or hide the back-to-top button based on scroll position
  /* ================================
     Back To Top Button Js Start
    ================================ */

  // Function to toggle back-to-top button visibility
  $windowOn.on("scroll", function () {
    if ($(this).scrollTop() > 20) {
      $("#gt-back-top").addClass("show");
    } else {
      $("#gt-back-top").removeClass("show");
    }
  });

  $documentOn.on("click", "#gt-back-top", function () {
    $("html, body").animate({ scrollTop: 0 }, 800);
    return false;
  });
  // Create a throttled mousemove to reduce performance load (optional)

  document.addEventListener("DOMContentLoaded", function () {
    const sliderContainer = document.querySelector(".gt-game-case-slider");
    if (sliderContainer) {
      const slides = sliderContainer.querySelectorAll(".swiper-slide");
      const progressLine = document.getElementById("progressLine");
      const dots = document.querySelectorAll(".dots-container .dot");

      if (!progressLine || dots.length === 0 || slides.length === 0) {
        console.warn(
          "Required elements for Swiper setup are missing (progress line or dots).",
        );
        return;
      }

      const totalSlides = slides.length;

      const swiper = new Swiper(sliderContainer, {
        speed: 1300,
        loop: true,
        direction: "vertical",
        mousewheel: true,
        // autoplay: {
        //   delay: 2000,
        //   disableOnInteraction: false,
        // },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        on: {
          slideChangeTransitionStart: function () {
            const activeDotIndex = this.realIndex;
            const widthPercentage = ((activeDotIndex + 1) / totalSlides) * 100;

            progressLine.style.transition = `width ${this.params.speed}ms linear`;
            progressLine.style.width = `${widthPercentage}%`;

            dots.forEach((dot) => dot.classList.remove("active"));

            if (dots[activeDotIndex]) {
              dots[activeDotIndex].classList.add("active");
            }
          },

          loopFix: function () {
            if (
              this.realIndex === 0 &&
              this.previousRealIndex === totalSlides - 1
            ) {
              progressLine.style.transition = "none";
              progressLine.style.width = "0%";

              setTimeout(() => {
                progressLine.style.transition = `width ${swiper.params.speed}ms linear`;
                progressLine.style.width = `${(1 / totalSlides) * 100}%`;
              }, 50); // 50ms delay
            }
          },
        },
      });

      if (dots.length > 0) {
        dots[0].classList.add("active");
        progressLine.style.width = `${(1 / totalSlides) * 100}%`;
      }
    }
  });

  //>> Gt hero Slider Start <<//
  window.onload = function () {
    let current = 1; // Start with the second slide as active

    function updateSlides() {
      const slides = document.querySelectorAll(".slide");

      slides.forEach((slide) => {
        slide.classList.remove("active", "small");
      });

      if (slides[current - 1]) slides[current - 1].classList.add("small");
      if (slides[current]) slides[current].classList.add("active");
      if (slides[current + 1]) slides[current + 1].classList.add("small");
    }

    function goToNextSlide() {
      const container = document.querySelector(".slider-container");
      if (!container || container.children.length === 0) return;

      const first = container.firstElementChild;
      container.appendChild(first.cloneNode(true));
      container.removeChild(first);

      current = 1;
      updateSlides();
    }

    function goToPrevSlide() {
      const container = document.querySelector(".slider-container");
      if (!container || container.children.length === 0) return;

      const last = container.lastElementChild;
      container.insertBefore(last.cloneNode(true), container.firstElementChild);
      container.removeChild(last);

      current = 1;
      updateSlides();
    }

    // Initial update
    updateSlides();

    // Auto slide every 3 seconds
    setInterval(goToNextSlide, 3000);

    // Add click events to navigation buttons
    const nextBtn = document.querySelector(".array-next");
    const prevBtn = document.querySelector(".array-prev");

    if (nextBtn) nextBtn.addEventListener("click", goToNextSlide);
    if (prevBtn) prevBtn.addEventListener("click", goToPrevSlide);
  };
  function loader() {
    $windowOn.on("load", function () {
      // Animate loader off screen
      $(".preloader").addClass("loaded");
      $(".preloader").delay(200).fadeOut();
    });
  }

  loader();
})(jQuery); // End jQuery

/* =====================================================
   Signup Modal
   ===================================================== */

function selectAvatar(avatar) {
    const avatarPreview = document.getElementById("avatarPreview");
    const cameraIcon = document.getElementById("cameraIcon");
    const avatarInput = document.getElementById("avatarInput");

    avatarPreview.src = avatarBasePath + avatar;

    avatarPreview.style.display = "block";

    cameraIcon.style.display = "none";

    avatarInput.value = avatar;

    // Close the modal
    const modalEl = document.getElementById("avatarModal");
    const modal = bootstrap.Modal.getInstance(modalEl);
    modal.hide();
}



/* =====================================================
   SGX Snake Game
   ===================================================== */

(function () {
  const canvas = document.getElementById("sgxCanvas");
  const ctx = canvas.getContext("2d");

  const scoreEl = document.getElementById("sgxScore");
  const statusEl = document.getElementById("sgxStatus");

  const startBtn = document.getElementById("sgxStartBtn");
  const restartBtn = document.getElementById("sgxRestartBtn");

  const difficultySelect = document.getElementById("sgxDifficulty");
  const scoreInput = document.getElementById("sgxScoreInput");
  const gameForm = document.getElementById("sgxGameForm");

  /* ---------- Board Settings ---------- */
  const GRID_SIZE = 20;
  const CELL_SIZE = canvas.width / GRID_SIZE;

  const SPEEDS = {
    easy: 150,
    medium: 110,
    hard: 75,
  };

  /* ---------- Game State ---------- */
  let snake = [];
  let food = {};
  let direction = { x: 1, y: 0 };
  let nextDirection = { x: 1, y: 0 };
  let score = 0;
  let loop = null;
  let running = false;
  let hasStarted = false;
  let tongueTick = 0;

  /* ---------- Helpers ---------- */
  function randCell() {
    return {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  }

  function samePos(a, b) {
    return a.x === b.x && a.y === b.y;
  }

  function resetGame() {
    const mid = Math.floor(GRID_SIZE / 2);
    snake = [
      { x: mid, y: mid },
      { x: mid - 1, y: mid },
      { x: mid - 2, y: mid },
    ];
    direction = { x: 1, y: 0 };
    nextDirection = { x: 1, y: 0 };
    score = 0;
    scoreEl.textContent = "0";
    spawnFood();
    draw();
    statusEl.textContent = "Press Start or use WASD / Arrow keys";
  }

  function spawnFood() {
    let pos;
    do {
      pos = randCell();
    } while (snake.some((s) => samePos(s, pos)));
    food = pos;
  }

  function drawCell(x, y, color) {
    ctx.fillStyle = color;
    ctx.fillRect(
      x * CELL_SIZE + 1,
      y * CELL_SIZE + 1,
      CELL_SIZE - 2,
      CELL_SIZE - 2,
    );
  }

  function drawGrid() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#02040a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }

  function draw() {
    drawGrid();

    // Apple body
    drawCell(food.x, food.y, "#e63946");

    // Apple leaf
    ctx.fillStyle = "#2ecc71";
    ctx.fillRect(
      food.x * CELL_SIZE + CELL_SIZE * 0.6,
      food.y * CELL_SIZE + CELL_SIZE * 0.1,
      CELL_SIZE * 0.25,
      CELL_SIZE * 0.25,
    );

    // Snake
    snake.forEach((s, i) => {
      const baseX = s.x * CELL_SIZE;
      const baseY = s.y * CELL_SIZE;

      if (i === 0) {
        // HEAD
        drawCell(s.x, s.y, "rgba(0,255,128,0.95)");

        /* -------- Snake Eyes (slanted) -------- */
        ctx.fillStyle = "#111";

        ctx.beginPath();
        ctx.ellipse(
          baseX + CELL_SIZE * 0.35,
          baseY + CELL_SIZE * 0.35,
          2.5,
          4,
          Math.PI / 6,
          0,
          Math.PI * 2,
        );
        ctx.ellipse(
          baseX + CELL_SIZE * 0.65,
          baseY + CELL_SIZE * 0.35,
          2.5,
          4,
          -Math.PI / 6,
          0,
          Math.PI * 2,
        );
        ctx.fill();

        /* -------- Animated Forked Tongue -------- */
        if (tongueTick % 20 < 10) {
          ctx.strokeStyle = "#e63946";
          ctx.lineWidth = 2;

          const mouthX = baseX + CELL_SIZE * 0.5;
          const mouthY = baseY + CELL_SIZE * 0.65;

          ctx.beginPath();
          ctx.moveTo(mouthX, mouthY);
          ctx.lineTo(mouthX, mouthY + CELL_SIZE * 0.18);
          ctx.stroke();

          // Fork
          ctx.beginPath();
          ctx.moveTo(mouthX, mouthY + CELL_SIZE * 0.18);
          ctx.lineTo(mouthX - 4, mouthY + CELL_SIZE * 0.25);
          ctx.moveTo(mouthX, mouthY + CELL_SIZE * 0.18);
          ctx.lineTo(mouthX + 4, mouthY + CELL_SIZE * 0.25);
          ctx.stroke();
        }
      } else {
        // BODY
        drawCell(s.x, s.y, "rgba(0,255,128,0.5)");
      }
    });
  }

  function isReverse(a, b) {
    return a.x === -b.x && a.y === -b.y;
  }

  function step() {
    tongueTick++;

    if (!running) return;

    if (!isReverse(nextDirection, direction)) {
      direction = nextDirection;
    }

    const head = snake[0];
    const newHead = {
      x: head.x + direction.x,
      y: head.y + direction.y,
    };

    // Wall collision
    if (
      newHead.x < 0 ||
      newHead.x >= GRID_SIZE ||
      newHead.y < 0 ||
      newHead.y >= GRID_SIZE
    ) {
      return gameOver();
    }

    // Self collision
    if (snake.some((s) => samePos(s, newHead))) {
      return gameOver();
    }

    snake.unshift(newHead);

    // Eat food
    if (samePos(newHead, food)) {
      score += 10;
      scoreEl.textContent = score;
      spawnFood();
    } else {
      snake.pop();
    }

    draw();
  }

  function startGame() {
    if (running) return;

    running = true;
    hasStarted = true;

    startBtn.disabled = true;
    difficultySelect.disabled = true;

    const difficulty = difficultySelect.value;
    statusEl.textContent = `Playing (${difficulty.toUpperCase()})`;

    loop = setInterval(step, SPEEDS[difficulty]);
  }

  function gameOver() {
    running = false;
    hasStarted = false;

    clearInterval(loop);
    loop = null;

    statusEl.textContent = `Game Over — Score: ${score}`;

    startBtn.disabled = false;
    difficultySelect.disabled = false;

    // Submit score via POST form
    scoreInput.value = score;
    gameForm.submit();
  }

  function restartGame() {
    if (loop) {
      clearInterval(loop);
      loop = null;
    }

    running = false;
    hasStarted = false;

    startBtn.disabled = false;
    difficultySelect.disabled = false;

    resetGame();
  }

  /* ---------- Input (AUTO-START) ---------- */
  window.addEventListener(
    "keydown",
    function (e) {
      let dir = null;

      switch (e.key.toLowerCase()) {
        case "arrowup":
        case "w":
          dir = { x: 0, y: -1 };
          break;
        case "arrowdown":
        case "s":
          dir = { x: 0, y: 1 };
          break;
        case "arrowleft":
        case "a":
          dir = { x: -1, y: 0 };
          break;
        case "arrowright":
        case "d":
          dir = { x: 1, y: 0 };
          break;
        default:
          return;
      }

      e.preventDefault();

      // Auto-start on first movement
      if (!hasStarted) {
        startGame();
      }

      nextDirection = dir;
    },
    { passive: false },
  );

  /* ---------- Buttons ---------- */
  startBtn.addEventListener("click", startGame);
  restartBtn.addEventListener("click", restartGame);

  /* ---------- Init ---------- */
  resetGame();
})();
