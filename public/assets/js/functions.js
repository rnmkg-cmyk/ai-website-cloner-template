//pagetop
$(function(){
	$('a[href^=#].page_link').click(function() {
		var speed = 250;
		var href= $(this).attr("href");
		var target = $(href == "#" || href == "" ? 'html' : href);
		var position = target.offset().top;
		$('html, body').animate({scrollTop:position}, 1200, 'swing');
		return false;
	});
	
	var w = $(window).width();
	var Body = $('body');
	var scTop = 800;
	
	if(!$(this).hasClass('top') && w <= 1024){
		scTop = 400;
	}
	$(window).scroll(function () {
		if ($(this).scrollTop() > scTop) {
			Body.addClass('active');
		} else {
			Body.removeClass('active');
		}
	});
	
	$(".btn_nav").click(function(){
		if($('body').hasClass('nav_active')){
			$("body").removeClass("nav_active");
			$("body").addClass("nav_inactive");
			$("header .btn_nav .title").html("Menu");
		}else{
			$("body").removeClass("nav_inactive");
			$("body").addClass("nav_active");
			$("header .btn_nav .title").html("Close");
		}
	});
	$(".header_inner a").click(function(){
		var w = $(window).width();
		if(w <= 801){
			$("body").removeClass("nav_active");
			$("body").addClass("nav_inactive");
			$("header .btn_nav .title").html("Menu");
		}else{
			$("body").removeClass("nav_inactive");
			$("body").addClass("nav_active");
			$("header .btn_nav .title").html("Close");
		}
	});
});

$(function () {
	window.onload = function() {
		$('.fade_first').each(function () {
			const targetPosition = $(this).offset().top;
				$(this).addClass("fadeIn");
		});
	}
	$(window).scroll(function () {
		const wHeight = $(window).height();
		const scrollAmount = $(window).scrollTop();
		$('.fade').each(function () {
			const targetPosition = $(this).offset().top;
			if(scrollAmount > targetPosition - wHeight + 100) {
				$(this).addClass("fadeIn");
			}
		});
	});
});

$(window).scroll(function() {
	var w = $(window).width();
	var pageHeight = $(document).innerHeight();
	var winHeight = $(window).innerHeight();
	var sclTop = $(window).scrollTop();
	var footHeight = $('.footer').innerHeight();
	var footinnerHeight = $('.footer_contact').innerHeight() +  $('.footer_map').innerHeight() + 160;
	var cpPos = pageHeight - winHeight - sclTop - footHeight + footinnerHeight;
	if(w >= 801){
		if(cpPos <= 0){
			$('.bnr_recruit_fixed').addClass('out');
		}else{
			$('.bnr_recruit_fixed').removeClass('out');
		}
	}
});
