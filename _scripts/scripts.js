// JavaScript Document

onLoad(functionOne);
onLoad(functionTwo);
onLoad(functionThree);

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
var timeToChange = 10;

var change_content;

var fade_speed = 50;
var fadeTo = 0;

var btnActive = false;
var newVal;
var prevBtn = false;

var position = 0;
// Prepare the slider's content when slide up is done
var anim_reverseOver;

var animateUp_speed = 8;
var animateDown_speed = 20;

var allSlides = document.getElementsByClassName("mySlides");

function autoAdvance(){
	
	// When Next/Prev slide btn has been clicked.
	if(btnActive == true && anim_reverseOver == true){
		activate_newVal();
	}
	
	// Automatically cycle through slides
	if(window.timePassed == window.timeToChange){
		// INITIAL VALUES TO BE USED 
		window.timePassed = 0;
		
		makeRoom_for_currContent();
		
		var curr_img = document.getElementById("curr_img");
		curr_img.style.opacity = 0;
		
		var parent = document.getElementById("currSlide_content");
		parent.style.display = "none";
		
		window.fadeTo = 0;
		// Change the content now or time to set affilliated content to new image.
		change_content = true;
		
		if(autoPlay == true){
			window.countSlides += 1;
			subsequentSlides();
		}else{
			subsequentSlides();
		}
		window.autoPlay = true;
		//console.log("Counting Over...");
	}else{
		window.timePassed += 1;
		if(window.timePassed == window.timeToChange){
			animateUp();
		}
		//console.log(window.timePassed);
	}
	setTimeout(autoAdvance, 1000);
}

// INITIALIZE THE FIRST SLIDE
function first_slide(){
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
		if(getImg_curr[i].className == "sliderNum_txt"){
			var txt = curr_slideIndex+1+" / "+allSlides.length;
			getImg_curr[i].innerHTML = txt;
		}
	}
	
	//makeRoom_for_currContent();
	display_currContent();
	fadeIn();
	animateDown();
	
	//subsequentSlides();
}
// OTHER SLIDES TO FOLLOW
function subsequentSlides(){
	var prev_img = document.getElementById("prev_img");
	var curr_img = document.getElementById("curr_img");
	
	if(countSlides > allSlides.length){
		// .length always begins counting from 1
		// but index begins from 0
		// countSlides has to always begin from 1 to be in proportion with allSlides.length
		window.countSlides = 1;
	}
	if(countSlides < 1){
		window.countSlides = allSlides.length;
	}
	
	// Reduce by 1 to get the allSlides index from 0
	window.curr_slideIndex = countSlides-1;
	
	// When the previous button is clicked.
	if(window.prevBtn == true){
		// and the current slideindex is equal to the length/last of all the allSlides
		if(window.curr_slideIndex == allSlides.length-1){
			// then set the previous slideindex to be first.
			window.prev_slideIndex = 0;
		}else{
			window.prev_slideIndex = window.countSlides;
		}
	}else{
		// Reduce by 1 to get the number before curr_slideIndex
		window.prev_slideIndex = window.curr_slideIndex-1;	
		
		// prev_slideIndex can't be -1'negative 1' before 0
		// send or reset it to the last index of allSlides length
		if(window.curr_slideIndex == 0){
			window.prev_slideIndex = allSlides.length-1;
		}
	}
	window.prevBtn = false;
	
	var getImg_prev = allSlides[prev_slideIndex].childNodes;
	var getImg_curr = allSlides[curr_slideIndex].childNodes;
	
	for(var i=0; i<getImg_prev.length; i++){
		if(getImg_prev[i].nodeName == "IMG"){
			//prev_img.src = getImg_prev[i].src;
			prev_img.setAttribute('src', getImg_prev[i].src);
		}
	}
	for(var i=0; i<getImg_curr.length; i++){
		if(getImg_curr[i].nodeName == "IMG"){
			//curr_img.src = getImg_curr[i].src;
			curr_img.setAttribute('src', getImg_curr[i].src);
		}
		if(getImg_curr[i].className == "sliderNum_txt"){
			var txt = curr_slideIndex+1+" / "+allSlides.length;
			getImg_curr[i].innerHTML = txt;
		}
	}
		
	makeRoom_for_currContent();
	display_currContent();
	
	//curr_img.style.opacity = 1;
	fadeIn();
	animateDown();
}

// FADE IN & OUT EFFECT
function fadeIn(){
	var fade_in;
	fade_in = setInterval(function(){		
		if(fadeTo == 20){
			clearInterval(fade_in);
			// When slider image fade-in is complete, don't change the content.
			change_content = false;
		}else{
			window.fadeTo+=1;
		}
		
		fadeEffect(window.fadeTo);
	}, fade_speed);
}
function fadeOut(){
	var fade_out;
	fade_out = setInterval(function(){		
		if(fadeTo == 0){
			clearInterval(fade_out);
		}else{
			window.fadeTo-=1;
		}
		
		fadeEffect(window.fadeTo);
	}, fade_speed);
}
function fadeEffect(value){
	var curr_img = document.getElementById("curr_img");
	curr_img.style.opacity = value/15;
}

// ANIMATION EFFECT
function animateDown(){
	var animDown = 0;	
	animDown = setInterval(function(){
		// 49 because 1 is always added before it gets to clearInterval();
		if(position == 49){
			clearInterval(animDown);
		}else{
			window.position+=1;
		}
		//console.log(animDown);
		
		animate(window.position);
	}, animateDown_speed);
}
function animateUp(){
	var animUp = 0;
	animUp = setInterval(function(){		
		if(position == 0){
			clearInterval(animUp);
			// Anything can now take place when animating up is done.
			window.anim_reverseOver = true;
		}else{
			window.position-=1;
			// Animating up still in progress.
			window.anim_reverseOver = false;
		}
		//console.log(animUp);
		
		animate(window.position);
	}, animateUp_speed);
}
function animate(newPos){
	var parent = document.getElementById("currSlide_content");
	parent.style.display = "block";
	var children = parent.childNodes;
	for(i=0; i<children.length; i++){
		// var child_class = children[i].nodeName;
		if(children[i].className == "slider_content"){
			children[i].style.top = newPos + 'px';
			children[i].style.opacity = newPos/50;
		}
	}
}

// PREPARE THE CURRENT SLIDE'S CONTENT AND IT'S CONTAINER
function makeRoom_for_currContent(){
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
			//if(getContent_curr[i].className == "slider_content"){
				copy = getContent_curr[i].cloneNode(true);
				currSlide_contentContainer.appendChild(copy);
			}
		}
	}
}

// INITIALIZE THE NEXT/PREV BTN
function changeSlide(n){
	animateUp();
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

function functionOne(){
	$.get('_load_contents/all_headerContent.html', null, function(text){
		$("header").html(text);
		
		first_slide();
		autoAdvance();
	});
	$("footer").load("_load_contents/page_footer.html");
}



function functionTwo(){
	$(window).scroll(function(){
		if($(this).scrollTop() > 500){
			$('.scrollUp').fadeIn(1000);
		}else{
			$('.scrollUp').fadeOut(1000);
		}
	});
	document.getElementsByClassName("scrollUp")[0].onclick = function(){
		//this.style.backgroundColor = "red";
		$('html, body').animate({scrollTop: 0}, 2000);
	};
}



function functionThree(){
	contactAddress();
}
function contactAddress(){
	var
	i,
	select = document.getElementById("select-address"),
	selectAddr = document.getElementById("selected-list"),
	store_defaultInscription,
	defaultInscription = selectAddr.getElementsByTagName("div"),
	listAddr = document.getElementById("all-list"),
	Addr = listAddr.getElementsByTagName("span"),
	address = document.getElementsByClassName("address");
	
	select.style.display = "block";
	store_defaultInscription = defaultInscription[0].innerHTML;
	
	selectAddr.onclick = function(){
		for(i=0; i<Addr.length; i++){
			// This is getting selected index
			// for now this is what works & later find another way to make it work
			// maybe pass i as param into the function.
			Addr[i].setAttribute("alt", i+1);
			
			Addr[i].onclick = function(){
				var number = this.getAttribute("alt");
				var index = this.getAttribute("alt")-1;
				
				var toStr = number.toString(), color = number;
				
				defaultInscription[0].innerHTML = this.innerHTML;
				for(i=0; i<address.length; i++){
					address[i].style.display = "none";
				}
				address[index].style.display = "block";
				
				document.getElementById("address-"+number).style.color = "#ae8"+color*3+color*3+color*3;
				listAddr.style.display = "none";
			}; // Addr[i].onclick
		} // For loop
		listAddr.style.display = "block";
	}; // selectAddr.onclick
	
	for(i=0; i<address.length; i++){
		var get_txt = address[i].getAttribute("alt"), new_txt = document.createTextNode(get_txt), addrList = document.createElement("span");
		
		addrList.appendChild(new_txt);
		listAddr.appendChild(addrList);
		if(i === 0){
			address[i].style.display = "block";
		}else{
			address[i].style.display = "none";
		} // Else
	} // For loop
}
