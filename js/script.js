$(document).ready(function () {



	// $('.single-service img').click(function() {
	//  //$('.hideme').hide();  
	//   if ($(this).hasClass('active')) {    
	//     $(this).removeClass('active');
	//     $('.hideme').hide();
	//   } else {
	//     $('.hideme').show();
	//     $('.single-hiden-content').removeClass('active');
	//     $(this).addClass('active');
	//     $(this).next().filter('.hideme').show();
	//   }
	// });

	jQuery(function(){
	        jQuery('.single-service img').click(function(){
		          jQuery('.single-hiden-content').hide();
		          jQuery('#con'+$(this).attr('target')).show();
	        });

	        jQuery('.single-service img').click(function(){
		        if ($(this).hasClass('active')) {    
				    $(this).removeClass('active');
				  } else {
				    $(this).addClass('active');
				  }

	        });
	});


});

