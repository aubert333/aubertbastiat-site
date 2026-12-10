$( document ).ready(function() {

    $( "body" ).on( "click", 'a[href="#two-step"]', function() {
        $('#two-step').addClass('modal--open');
        $('html').addClass('stop-scroll--html');
        $('body').addClass('stop-scroll--body');
    });
    
    $( "body" ).on( "click", '#two-step .close-x', function() {
        $('#two-step').removeClass('modal--open');
        $('html').removeClass('stop-scroll--html');
        $('body').removeClass('stop-scroll--body');
    });
});

/*
  Responsive Menu
------------------------------------------------------------------------*/
jQuery(document).ready(function($) {
  "use strict";
  
  var ph1_responsive_menu = $(".responsive-menu");
  
  $('body').on( "click", 'a.responsive-menu-hand', function() {    
    if($(".responsive-menu").hasClass('active')){
      $(".responsive-menu").slideUp();
      $(".responsive-menu").removeClass('active');
      $("body").removeClass('mobile-menu-active');
    }else{
      $(".responsive-menu").slideDown();
      $(".responsive-menu").addClass('active');
      $("body").addClass('mobile-menu-active');
    }
    return false;
  });
  
  $('body').on( "click", 'a.responsive-menu-close', function() {
    $(".responsive-menu").slideUp();
    $(".responsive-menu").removeClass('active');
    $("body").removeClass('mobile-menu-active');
  });
});

jQuery(window).scroll(function() {
  "use strict";
  
  var sa_body_scroll = jQuery(document).scrollTop();
      
  if (sa_body_scroll > 50) {
    jQuery('.pf4_site_header').addClass('active');
  }else if(sa_body_scroll < 50){
    jQuery('.pf4_site_header').removeClass('active');
  }
});



/*
  Section 4 slider
----------------------------------------*/
jQuery(document).ready(function($) {
  "use strict";

  $('.tva5_slider').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      mobileFirst: true,
      arrows: true,
      dots: false,
      prevArrow: '<button class="slick-prev slick-arrow" aria-label="Previous" type="button" style=""><span class="svg"><svg xmlns="http://www.w3.org/2000/svg" width="114.933" height="30.959" viewBox="0 0 114.933 30.959"> <g id="Group_33" data-name="Group 33" transform="translate(-1460.312 -879.623)"> <g id="Group_8" data-name="Group 8" transform="translate(1461.313 881.029)"> <line id="Line_28" data-name="Line 28" x2="112.523" transform="translate(0 14.474)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> <line id="Line_29" data-name="Line 29" x2="11.659" y2="14.474" transform="translate(100.864)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> <line id="Line_30" data-name="Line 30" y1="13.669" x2="11.659" transform="translate(100.864 14.474)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> </g> </g> </svg></span><span>PREVIOUS</span></button>',
      nextArrow:'<button class="slick-next slick-arrow" aria-label="Next" type="button" style=""><span class="svg"><svg xmlns="http://www.w3.org/2000/svg" width="114.933" height="30.959" viewBox="0 0 114.933 30.959"> <g id="Group_33" data-name="Group 33" transform="translate(-1460.312 -879.623)"> <g id="Group_8" data-name="Group 8" transform="translate(1461.313 881.029)"> <line id="Line_28" data-name="Line 28" x2="112.523" transform="translate(0 14.474)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> <line id="Line_29" data-name="Line 29" x2="11.659" y2="14.474" transform="translate(100.864)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> <line id="Line_30" data-name="Line 30" y1="13.669" x2="11.659" transform="translate(100.864 14.474)" fill="none" stroke="#f8f8f8" stroke-linecap="round" stroke-width="2"/> </g> </g> </svg></span><span>NEXT</span></button>'
    });

    $('.vic7_testimonal').slick({
      slidesToShow: 1,
      slidesToScroll: 1,
      arrows: true,
      fade: true,
      prevArrow: '<button class="slick-prev slick-arrow" aria-label="Previous" type="button" style=""><span class="svg"><svg xmlns="http://www.w3.org/2000/svg" width="43.405" height="14.601" viewBox="0 0 43.405 14.601"><g id="Group_37" data-name="Group 37" transform="translate(0 2.5)"><line id="Line_26" data-name="Line 26" x2="30.404" transform="translate(0 4.801)" fill="none" stroke="#191414" stroke-width="1"/><g id="Polygon_1" data-name="Polygon 1" transform="translate(43.405 -2.5) rotate(90)" fill="none"><path d="M7.3,0l7.3,13H0Z" stroke="none"/><path d="M 7.300659656524658 2.042372703552246 L 1.708418846130371 12.00109958648682 L 12.89290046691895 12.00109958648682 L 7.300659656524658 2.042372703552246 M 7.300659656524658 -9.5367431640625e-07 L 14.60131931304932 13.00109958648682 L 0 13.00109958648682 L 7.300659656524658 -9.5367431640625e-07 Z" stroke="none" fill="#191414" class="p"/></g></g></svg></span></button>',
      nextArrow:'<button class="slick-next slick-arrow" aria-label="Next" type="button" style=""><span class="svg"><svg xmlns="http://www.w3.org/2000/svg" width="43.405" height="14.601" viewBox="0 0 43.405 14.601"><g id="Group_37" data-name="Group 37" transform="translate(0 2.5)"><line id="Line_26" data-name="Line 26" x2="30.404" transform="translate(0 4.801)" fill="none" stroke="#191414" stroke-width="1"/><g id="Polygon_1" data-name="Polygon 1" transform="translate(43.405 -2.5) rotate(90)" fill="none"><path d="M7.3,0l7.3,13H0Z" stroke="none"/><path d="M 7.300659656524658 2.042372703552246 L 1.708418846130371 12.00109958648682 L 12.89290046691895 12.00109958648682 L 7.300659656524658 2.042372703552246 M 7.300659656524658 -9.5367431640625e-07 L 14.60131931304932 13.00109958648682 L 0 13.00109958648682 L 7.300659656524658 -9.5367431640625e-07 Z" stroke="none" fill="#191414"" class="p"/></g></g></svg></span></button>'
    });
});

jQuery(document).ready(function($) {
  $('.counter').counterUp({
    delay: 10,
    time: 1000
  });
});

$( ".hamburger" ).click(function() {
      
      
      if(!$(this).hasClass('hamburger--opened')){
          $('.header__content--mobile').removeClass('active');
      }else{
        $('.header__content--mobile').addClass('active');
      }
});