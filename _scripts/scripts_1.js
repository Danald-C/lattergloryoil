/* ANIMATION EFFECT */
// JavaScript Document

onLoad(functionOne);
// onLoad(functionTwo);
// onLoad(functionThree);

// PREPARE THE DOCUMENT FOR WHICHEVER ACTIVE FUNCTION
function onLoad(newFunction){
	var win_Onload = window.onload;

	if(typeof win_Onload == "function"){
		window.onload = function(){
			if(win_Onload){
				win_Onload();
			}
			newFunction();
		}
	}else{
		window.onload = newFunction;
	}
}

//var countSlides = 1;
var countSlides;
//var curr_slideIndex = 0;
var curr_slideIndex;
var prev_slideIndex;
var autoPlay = true;
var timePassed = 0;
var timeToChange = 5;

var change_content;

var fade;
var fade_speed = 50;
var fadeTo = 0;

var btnActive = false;
var newVal;
var prevBtn = false;

var position = 0;
var anim;
// Prepare the slider's content when slide up is done
var anim_reverseOver;

var animateUp_speed = 8;
var animateDown_speed = 15;
	
var autoContinue;
var recycleSlides = false;
function functionOne(){
	// $("header").load("all_headerContent.html", function(){
	// });
	$.get('_load_contents/all_headerContent.html', null, function(text){
		$("header").html(text);
		
		// Display the first slide.
		first_slide();
		// Prepare first set and display them one-by-one.
		autoContinue = setInterval(autoAdvance, 1000);
	});
	
	$("footer").load("_load_contents/page_footer.html");
}
function autoAdvance(){
	
	// Recycle/Restart after each set.
	reset_And_StartCycle();
	
	// When Next/Prev slide btn has been clicked.
	if(btnActive == true && anim_reverseOver == true){
		activate_newVal();
	}
	
	// Automatically cycle through slides
	if(window.timePassed == window.timeToChange){
		window.timePassed = 0;
		
		/* INITIAL VALUES TO BE USED */
		remove_currContent();
		
		var curr_img = document.getElementById("curr_img");
		curr_img.style.opacity = 0;
		
		var parent = document.getElementById("currSlide_content");
		parent.style.display = "none";
		
		window.fadeTo = 0;
		// Change the content now or time to set affilliated content to new image.
		change_content = true;
		
		if(autoPlay == true){
			window.countSlides += 1;
			showSlides();
		}else{
			showSlides();
		}
		window.autoPlay = true;
	}else{
		window.timePassed += 1;
		if(window.timePassed == window.timeToChange){
			anim = setInterval(animateUp, animateUp_speed);
		}
	}
	
}
function reset_And_StartCycle(){
	if(recycleSlides == true){
		clearInterval(autoContinue);
		autoContinue = setInterval(autoAdvance, 1000);
	}
	//console.log(window.recycleSlides);
}
function showSlides(){
	var i;
	var slides = document.getElementsByClassName("mySlides");
	var prev_img = document.getElementById("prev_img");
	var curr_img = document.getElementById("curr_img");
	
	if(countSlides > slides.length){
		// .length always begins counting from 1
		// but index begins from 0
		// countSlides has to always begin from 1 to be in proportion with slides.length
		window.countSlides = 1;
	}
	if(countSlides < 1){
		window.countSlides = slides.length;
	}
	
	// Reduce by 1 to get the slides index from 0
	window.curr_slideIndex = countSlides-1;
	
	// When the previous button is clicked.
	if(window.prevBtn == true){
		// and the current slideindex is equal to the length/last of all the slides
		if(window.curr_slideIndex == slides.length-1){
			// then set the previous slideindex to be first.
			window.prev_slideIndex = 0;
		}else{
			window.prev_slideIndex = window.countSlides;
		}
	}else{
		// Reduce by 1 to get the number before curr_slideIndex
		window.prev_slideIndex = window.curr_slideIndex-1;	
		
		// prev_slideIndex can't be -1'negative 1' before 0
		// send or reset it to the last index of slides length
		if(window.curr_slideIndex == 0){
			window.prev_slideIndex = slides.length-1;
		}
	}
	
	// Order the slide cycle.
	if(window.curr_slideIndex == slides.length-1){
		recycleSlides = true;
	}else{
		recycleSlides = false;
	}
	window.prevBtn = false;
	
	var getImg_prev = slides[prev_slideIndex].childNodes;
	var getImg_curr = slides[curr_slideIndex].childNodes;
	
	for(i=0; i<getImg_prev.length; i++){
		if(getImg_prev[i].nodeName == "IMG"){
			//prev_img.src = getImg_prev[i].src;
			prev_img.setAttribute('src', getImg_prev[i].src);
		}
	}
	for(i=0; i<getImg_curr.length; i++){
		if(getImg_curr[i].nodeName == "IMG"){
			//curr_img.src = getImg_curr[i].src;
			curr_img.setAttribute('src', getImg_curr[i].src);
		}
	}
	remove_currContent();
	display_currContent();
	
	//curr_img.style.opacity = 1;
	fade = setInterval(fadeIn, fade_speed);
	anim = setInterval(animateDown, animateDown_speed);
}

/* FADE IN & OUT EFFECT */
function fadeIn(){
	if(fadeTo == 20){
		clearInterval(fade);
		/* if(window.timePassed == window.timeToChange){
			fade = setInterval(fadeOut, fade_speed);
		} */
		// When slider image fade-in is complete, don't change the content.
		change_content = false;
	}else{
		window.fadeTo+=1;
	}
	fadeEffect(window.fadeTo);
}
function fadeOut(){
	if(fadeTo == 0){
		clearInterval(fade);
	}else{
		window.fadeTo-=1;
	}
	fadeEffect(window.fadeTo);
}
function fadeEffect(){
	var curr_img = document.getElementById("curr_img");
	curr_img.style.opacity = window.fadeTo/15;
}

/* ANIMATION EFFECT */
function animateDown(){
	if(position == 50){
		clearInterval(anim);
	}else{
		window.position+=1;
	}
	animate(window.position);
}
function animateUp(){
	if(position == 0){
		clearInterval(anim);
		// Anything can now take place when animating up is done.
		window.anim_reverseOver = true;
	}else{
		window.position-=1;
		// Animating up still in progress.
		window.anim_reverseOver = false;
	}
	animate(window.position);
}
function animate(position){
	var parent = document.getElementById("currSlide_content");
	parent.style.display = "block";
	var children = document.getElementById("currSlide_content").childNodes;
	for(i=0; i<children.length; i++){
		// var child_class = children[i].nodeName;
		if(children[i].className == "slider_content"){
			children[i].style.top = position + 'px';
			children[i].style.opacity = position/50;
		}
	}
}

/* PREPARE THE CURRENT SLIDE'S CONTENT AND IT'S CONTAINER */
function remove_currContent(){
	var currSlide_contentContainer = document.getElementById("currSlide_content");
	var these_children = document.getElementById("currSlide_content").childNodes;
	
	for(var i=0; i<these_children.length; i++){
		currSlide_contentContainer.removeChild(these_children[i]);
	}
}
function display_currContent(){
	var curr_slide = document.getElementsByClassName("mySlides");
	var getContent_curr = curr_slide[window.curr_slideIndex].childNodes;
	var currSlide_contentContainer = document.getElementById("currSlide_content");
	var copy;
	if(change_content == true){
		for(var i=0; i<getContent_curr.length; i++){
			if(getContent_curr[i].nodeName == "DIV"){
				copy = getContent_curr[i].cloneNode(true);
				currSlide_contentContainer.appendChild(copy);
			}
		}
	}
}

/* INITIALIZE THE FIRST SLIDE */
function first_slide(){
	var allSlides = document.getElementsByClassName("mySlides");
	var prev_img = document.getElementById("prev_img");
	var curr_img = document.getElementById("curr_img");
	var randNum = Math.floor(Math.random() * allSlides.length);
	
	window.countSlides = randNum;
	window.curr_slideIndex = countSlides-1;
	window.prev_slideIndex = curr_slideIndex-1;
	
	if(window.curr_slideIndex <= 0){
		window.curr_slideIndex = 0;
		window.countSlides = curr_slideIndex+1;
		window.prev_slideIndex = allSlides.length-1;
	}
	if(window.curr_slideIndex == allSlides.length-1){
		window.prev_slideIndex = curr_slideIndex-1;
		window.countSlides = 1;
	}
	//prev_slideIndex = allSlides.length-1;
	
	// A good time to get the first content.
	change_content = true;
	
	var getImg_prev = allSlides[prev_slideIndex].childNodes;
	var getImg_curr = allSlides[curr_slideIndex].childNodes;
	for(i=0; i<getImg_prev.length; i++){
		if(getImg_prev[i].nodeName == "IMG"){
			//prev_img.src = getImg_prev[i].src;
			prev_img.setAttribute('src', getImg_prev[i].src);
		}
	}
	for(i=0; i<getImg_curr.length; i++){
		if(getImg_curr[i].nodeName == "IMG"){
			//curr_img.src = getImg_curr[i].src;
			curr_img.setAttribute('src', getImg_curr[i].src);
		}
	}
	//remove_currContent();
	display_currContent();
	fade = setInterval(fadeIn, fade_speed);
	anim = setInterval(animateDown, animateDown_speed);
	
	//showSlides();
}

/* INITIALIZE THE NEXT/PREV BTN */
function changeSlide(n){
	clearInterval(anim);
	anim = setInterval(animateUp, animateUp_speed);
	// A button was clicked, process it now.
	btnActive = true;
	window.newVal = n;
}
// PROCESS WHICHEVER BUTTON WAS CLICKED.
function activate_newVal(){
	window.timePassed = window.timeToChange;
	window.autoPlay = false;
	window.countSlides += window.newVal;
	if(window.newVal == -1){
		window.prevBtn = true;
	}else{
		window.prevBtn = false;		
	}
	// Cancel the button call after it has been processed.
	btnActive = false;
}