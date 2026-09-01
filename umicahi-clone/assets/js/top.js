$(function(){
	$(document).ready(function(){
		 $('.load').delay(1200).fadeOut(800);
	});
});

$(function(){

	$('.mainvisual .slide').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		dots: false,
		autoplaySpeed: 6000,
		speed: 2000,
		focusOnSelect: true,
		fade: true,
		autoplay: true,
		adaptiveHeight: false,
		ariableWidth: true,
		variableWidth: false,
		responsive: [
			{breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					infinite: true
				}
			},
			{breakpoint: 800,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					variableWidth: false,
					adaptiveHeight: true,
					dots: false
				}
			},
		]
	});

	$.simpleTicker($(".news_inner"),{'effectType':'fade'});

	$('.episode_list_inner').slick({
		slidesToShow: 1,
		slidesToScroll: 1,
		arrows: false,
		dots: false,
		autoplaySpeed: 6000,
		speed: 2000,
		focusOnSelect: false,
		centerMode: true,
		autoplay: true,
		adaptiveHeight: false,
		ariableWidth: true,
		variableWidth: true,
		infinite: true,
		responsive: [
			{breakpoint: 1024,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
				}
			},
			{breakpoint: 800,
				settings: {
					slidesToShow: 1,
					slidesToScroll: 1,
					 centerPadding: '6%',
					adaptiveHeight: false,
					variableWidth: false,
				}
			},
		]
	});

});
