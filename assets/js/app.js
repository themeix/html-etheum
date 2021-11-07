(function($) {
    "use strict";
     /*  Preloader */
    $(window).on('load',function(){
      var preLoder = $(".preloader");       
      preLoder.fadeOut(800);
    });  
    /*  Header Sticky */
    $(window).on('scroll', function(){
      var scroll = $(window).scrollTop();
      if (scroll >= 50) {
        $(".header-area").addClass("header-sticky");
      } else {
        $(".header-area").removeClass("header-sticky");
      }
    });
       
   /*  Mobile Menu */
   $(".mobile-toggle").on("click", function () {
    $(this).toggleClass("open");
    $(".toggle-menu-class").slideToggle();     
  }); 
  $(".toggle").on("click", function () { 
    if ($(this).text().includes("-")) { 
      $(this).text("+")
    } else { $(this).text("-")}  
    $(this).parent().siblings(".submenu").slideToggle();          
  });                                              

   /* Cursor Js */
   $('.client-slider').slick({
    dots: false,
    infinite: false, 
    speed: 1000, 
    slidesToShow: 6,
    slidesToScroll: 6,
    prevArrow: $('.client-prev'), 
    nextArrow: $('.client-next'),
    responsive: [
      {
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
  $("a,button,input,select,.multiple-select").mouseenter(function() {
          cursor.css({
              transform: "scale(3.2)"
          });  
      }).mouseleave(function() { 
          cursor.css({
              transform: "scale(1)"
          });
  });
 /* Fitvids Js */
 fitvids('.container'); 
/*  current date show  */
$('#spanYear').html(new Date().getFullYear()); 
/*  Modal-popup  */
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
/*  Image-popup  */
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
/* Aos Js */
 AOS.init({
    offset: 0, 
    delay: 0,  
    duration: 2000,             
    easing: 'ease', 
    once: true,
    mirror: true,
    anchorPlacement: 'top-center',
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