(function($) {
    "use strict";
    /*  Preloader */
  $(window).on('load',function(){
    var preLoder = $(".preloader");         
    preLoder.fadeOut(1500);
  });  
  /*  Fixed Header*/
  $(window).scroll(function() {
    if ($(this).scrollTop() > 0) {
        $(".header-area").addClass("header-sticky");
    } else {
        $(".header-area").removeClass("header-sticky");  
    }
  });   
   /*  Mobile Menu */
   $(".mobile-toggle").on("click", function () {
    $(this).toggleClass("open");
    $(".mobile-menu").slideToggle();     
  }); 
  $(".toggle").on("click", function () { 
    if ($(this).text().includes("-")) { 
      $(this).text("+")
    } else { $(this).text("-")}  
    $(this).parent().siblings(".submenu").slideToggle();          
  });                                              

   /* Cursor Js */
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
  $("a,button,input").mouseenter(function() {
          cursor.css({
              transform: "scale(3.2)"
          });
      }).mouseleave(function() {
          cursor.css({
              transform: "scale(1)"
          });
  });
  /*  Append Shop  */
  $('.product-infinite').infiniteScroll({
    path: function() {
      if ( this.loadCount < 4 ) { 
        let nextIndex = this.loadCount + 2;
        return `product/product-${nextIndex}.html`;
      }
    }, 
    append: '.product-box',
    button: '.load-more-btn',  
    checkLastPage: false, 
    scrollThreshold: false,
    status: '.page-load-status',  
    history: false,
  }); 
 /* Fitvids Js */
 fitvids('.container'); 
/*  current date show  */
$('#spanYear').html(new Date().getFullYear()); 
/*  Tabs nav  */
$('.tabs-nav a').click(function() {
  $('.tabs-nav li').removeClass('active');
  $(this).parent().addClass('active');
  let currentTab = $(this).attr('href');
  $('.tabs-content > .tabs-item').hide();
  $(currentTab).show();
  return false; 
});
/*  Modal-popup  */
$('.popup-modal').magnificPopup({
  type: 'inline',
  closeBtnInside: true,
  preloader: false,
  midClick: true,
  removalDelay: 300,
  mainClass: 'my-mfp-zoom-in'
});
/*  Image-popup  */
$('.image-popup').magnificPopup({
  type: 'image',
  gallery: {
    enabled: true   
  }, 
  closeOnContentClick: true,
  image: { 
    verticalFit: true
  },
  zoom: {
    enabled: true,
    duration: 300 
  }
});
  /* LocomotiveScroll Js */
const scroller = new LocomotiveScroll({
  el: document.querySelector('[data-scroll-main]'),
  smooth: true   
});
/*  Video-popup  */
$('.video-popup').magnificPopup({
  type: 'iframe',
  iframe: {
      patterns: {
          youtube: {
              index: 'youtube.com/',
              id: 'v=',
              src: 'http://www.youtube.com/embed/%id%?autoplay=1'
          },
      },
      srcAction: 'iframe_src',
  }
});
  /*  Nice results */
   $(document).ready(function() {
    $('.multiple-select').niceSelect();   
  });
  /*  Scrolltop  */
  function scrolltop(){   
    var wind = $(window);
    wind.on("scroll" ,function(){ 
        var scrollTop = wind.scrollTop();
        if(scrollTop >=500) {
            $(".footer-back").addClass("show");
        } else {
            $(".footer-back").removeClass("show");
        } 
        
  });
  $(".footer-back").on("click", function(){
    var bodyTop =  $("html, body"); 
      bodyTop.animate({scrollTop: 0},1000,"easeOutCubic");
  }); 
  }  
  scrolltop();
 
  
}(jQuery));  