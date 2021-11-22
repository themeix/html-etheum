(function($) {
  "use strict";
  /*
  ------------------------  
  Preloader
  --------------------------
  */
  $(window).on('load', function() {
     var boddy = $("body"); 
      var preLoder = $(".preloader");
      preLoder.fadeOut(800);
      boddy.addClass('body-scroll');   
  });
  /*
  ------------------------  
  Header Sticky
  --------------------------
  */
  $(window).on('scroll', function() {
      var scroll = $(window).scrollTop();
      if (scroll >= 50) {
          $(".header-area").addClass("header-sticky");
      } else {
          $(".header-area").removeClass("header-sticky");
      }
  });
  /*
  ------------------------  
   Mobile Menu 
  --------------------------
  */
  $(".mobile-toggle").on("click", function() {
      $(this).toggleClass("open");
      $(".toggle-menu-class").slideToggle();
  });
  $(".toggle").on("click", function() {
      if ($(this).text().includes("-")) {
          $(this).text("+")
      } else {
          $(this).text("-")
      }
      $(this).parent().siblings(".submenu").slideToggle();
  });
  /*
  ------------------------  
  Cursor Js
  --------------------------
  */
  $('.client-slider').slick({
      dots: false,
      infinite: false,
      speed: 1000,
      slidesToShow: 6,
      slidesToScroll: 6,
      prevArrow: $('.client-prev'),
      nextArrow: $('.client-next'),
      responsive: [{
              breakpoint: 1024,
              settings: {
                  slidesToShow: 4,
                  slidesToScroll: 4,
              }
          },
          {
              breakpoint: 768,
              settings: {
                  slidesToShow: 2,
                  slidesToScroll: 2
              }
          },
          {
              breakpoint: 320,
              settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1
              }
          }
      ]
  });
  /*
  ------------------------  
  Cursor Js
  --------------------------
  */
  var cursor = $(".cursor-direction");
  $(document).mousemove(function(e) {
      cursor.css({
          top: e.clientY - cursor.height() / 2,
          left: e.clientX - cursor.width() / 2
      });
  });
  $(document).mouseleave(function() {
      cursor.css({
          opacity: "0"
      });
  }).mouseenter(function() {
      cursor.css({
          opacity: "1"
      });
  });
  $(document).mousedown(function() {
      cursor.css({
          transform: "scale(.2)"
      });
  }).mouseup(function() {
      cursor.css({
          transform: "scale(1)"
      });
  });
  $("a,button,input,select,.multiple-select").mouseenter(function() {
      cursor.css({
          transform: "scale(3.2)"
      });
  }).mouseleave(function() {
      cursor.css({
          transform: "scale(1)"
      });
  });
  /*
  ------------------------  
  Append Shop
  --------------------------
  */
  $('.product-infinite').infiniteScroll({
      path: function() {
          if (this.loadCount < 4) {
              let nextIndex = this.loadCount + 2;
              return `product/product-${nextIndex}.html`;
          }
      },
      append: '.card-product-style',
      button: '.load-more-btn',
      checkLastPage: false,
      scrollThreshold: false,
      status: '.page-load-status',
      history: false,
  });
  $('.activity-infinite').infiniteScroll({
      path: function() {
          if (this.loadCount < 4) {
              let nextIndex = this.loadCount + 2;
              return `activity/activity-${nextIndex}.html`;
          }
      },
      append: '.card-activity-style',
      button: '.load-more-btn',
      checkLastPage: false,
      scrollThreshold: false,
      status: '.page-load-status',
      history: false,
  });
  $('.blog-infinite').infiniteScroll({
      path: function() {
          if (this.loadCount < 4) {
              let nextIndex = this.loadCount + 2;
              return `blog/blog-${nextIndex}.html`;
          }
      },
      append: '.card-blog-style-1',
      button: '.load-more-btn',
      checkLastPage: false,
      scrollThreshold: false,
      status: '.page-load-status',
      history: false,
  });
  $('.creator-infinite').infiniteScroll({
      path: function() {
          if (this.loadCount < 4) {
              let nextIndex = this.loadCount + 2;
              return `creator/creator-${nextIndex}.html`;
          }
      },
      append: '.card-creator-style',
      button: '.load-more-btn',
      checkLastPage: false,
      scrollThreshold: false,
      status: '.page-load-status',
      history: false,
  });
  /*
  ------------------------  
  Fitvids Js
  --------------------------
  */
  fitvids('.container');
  /*
  ------------------------  
  current date show
  --------------------------
  */
  $('#spanYear').html(new Date().getFullYear());
  /*  Tabs nav  */
  $('#table_id').DataTable({
      "bInfo": false,
      oLanguage: {
          sLengthMenu: "Show _MENU_",
      }
  });
  /*
  ------------------------  
  Tabs nav
  --------------------------
  */
  $('.tabs-nav a').click(function() {
      $('.tabs-nav li').removeClass('tabs-active');
      $(this).parent().addClass('tabs-active');
      let currentTab = $(this).attr('href');
      $('.tabs-content > .tabs-item').hide();
      $(currentTab).show();
      return false;
  });
  /*
  ------------------------  
  Modal-popup
  --------------------------
  */
  $('.popup-modal').magnificPopup({
      type: 'inline',
      closeBtnInside: true,
      preloader: false,
      midClick: true,
      removalDelay: 300,
      mainClass: 'my-mfp-zoom-in',
      callbacks: {
          open: function() {
              $(".main-area").addClass('mfp-zoom-blur');
          },
          close: function() {
              $(".main-area").removeClass('mfp-zoom-blur');
          },
      }
  });
  /*
  ------------------------  
  Image-popup
  --------------------------
  */
  $('.popup-video').magnificPopup({
      disableOn: 700,
      type: 'iframe',
      mainClass: 'mfp-fade',
      removalDelay: 160,
      preloader: false,
      fixedContentPos: false,
      mainClass: 'my-mfp-zoom-in',
      callbacks: {
          open: function() {
              $(".main-area").addClass('mfp-zoom-blur');
          },
          close: function() {
              $(".main-area").removeClass('mfp-zoom-blur');
          },
      }
  });
  /*
  ------------------------  
  Aos Js
  --------------------------
  */
  AOS.init({
      offset: 0,
      delay: 0,
      duration: 2000,
      easing: 'ease',
      once: true,
      mirror: true,
      anchorPlacement: 'top-center',
  });
  /*
  ------------------------  
  clipboard.js
  --------------------------
  */
  var clipboard = new ClipboardJS('.clipboard');
  /*
  ------------------------  
  Clock timer
  --------------------------
  */
  var curenttimestamp = new Date().getTime() + 1123200000 + 10800000 + 14000;
  var curenttimestamp1 = new Date().getTime() + 223200000 + 10800000 + 14000;
  var curenttimestamp2 = new Date().getTime() + 323200000 + 10800000 + 14000;
  var curenttimestamp3 = new Date().getTime() + 423200000 + 10800000 + 14000;
  var curenttimestamp4 = new Date().getTime() + 523200000 + 10800000 + 14000;
  var curenttimestamp5 = new Date().getTime() + 623200000 + 10800000 + 14000;
  var curenttimestamp6 = new Date().getTime() + 723200000 + 10800000 + 14000;
  var curenttimestamp7 = new Date().getTime() + 823200000 + 10800000 + 14000;
  var curenttimestamp8 = new Date().getTime() + 923200000 + 10800000 + 14000;
  $("#clock1").clock({
      "calendar": false,
      "timestamp": curenttimestamp,
      "langSet": "ru"
  });
  $("#clock2").clock({
      "calendar": false,
      "timestamp": curenttimestamp1,
      "langSet": "ru"
  });
  $("#clock3").clock({
      "calendar": false,
      "timestamp": curenttimestamp2,
      "langSet": "ru"
  });
  $("#clock4").clock({
      "calendar": false,
      "timestamp": curenttimestamp3,
      "langSet": "ru"
  });
  $("#clock5").clock({
      "calendar": false,
      "timestamp": curenttimestamp4,
      "langSet": "ru"
  });
  $("#clock6").clock({
      "calendar": false,
      "timestamp": curenttimestamp5,
      "langSet": "ru"
  });
  $("#clock7").clock({
      "calendar": false,
      "timestamp": curenttimestamp6,
      "langSet": "ru"
  });
  $("#clock8").clock({
      "calendar": false,
      "timestamp": curenttimestamp7,
      "langSet": "ru"
  });
  $("#clock9").clock({
      "calendar": false,
      "timestamp": curenttimestamp8,
      "langSet": "ru"
  });
  /*
  ------------------------  
  Nice results
  --------------------------
  */
  $('.multiple-select1').niceSelect();
  $('.multiple-select2').niceSelect();
  /*
  ------------------------  
  Isotope Collection
  --------------------------
  */
  $(window).on('load', function() {
    var $grid = $('.filter-collection').isotope({
        itemSelector: '.card-collection-item',
        masonry: {  
            gutter: 12 
        }, 
        layoutMode: 'fitRows'     
    })
    var filterFns = {
        numberGreaterThan50: function() {
            var number = $(this).find('.number').text();
            return parseInt(number, 10) > 50;
        },
        ium: function() {
            var name = $(this).find('.name').text();
            return name.match(/ium$/);
        }
    };
    $('.filters-button').on('click', 'button', function() {
        var filterValue = $(this).attr('data-filter');
        filterValue = filterFns[filterValue] || filterValue;
        $grid.isotope({
            filter: filterValue
        });
    });
    $('.filters-button').each(function(i, buttonGroup) {
        var $buttonGroup = $(buttonGroup);
        $buttonGroup.on('click', 'button', function() {
            $buttonGroup.find('.is-checked').removeClass('is-checked');
            $(this).addClass('is-checked');
        });
    });
});
  /*
  ------------------------  
  Scrolltop
  --------------------------
  */
  function scrolltop() {
      var wind = $(window);  
      wind.on("scroll", function() {
          var scrollTop = wind.scrollTop();
          if (scrollTop >= 500) {
              $(".footer-back").addClass("show");
          } else {
              $(".footer-back").removeClass("show");
          }

      });
      $(".footer-back").on("click", function() {
          var bodyTop = $("html, body");
          bodyTop.animate({
              scrollTop: 0
          }, 1000, "easeOutCubic");
      });
  }
  scrolltop();


}(jQuery));