const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

let count=0;

function afficherSlide(slide){
	let imgslide=document.createElement('img');
	imgslide.src='assets/images/slideshow/'+slide.image;
	imgslide.classList.add('banner-img');

	let tagLine = document.createElement('p');
	tagLine.innerHTML=slide.tagLine;

	let banner=document.getElementById('banner');
	banner.innerHTML="";
	banner.appendChild(imgslide);
	banner.appendChild(tagLine);

	afficheNavSlide();
	afficherDots();
} 

function afficherDots(){
	let dots=document.createElement('div');
	let banner=document.getElementById('banner');
	dots.classList.add('dots');

	for(let i=0; i<slides.length; i++){
		let dot=document.createElement('div');
		dot.classList.add('dot');
		dots.appendChild(dot);
		if (i==count){
			dot.classList.add('dot_selected');
		}
	}
	banner.appendChild(dots);
}

function afficheNavSlide(){
	let imgArrowLeft=document.createElement('img');
	imgArrowLeft.src='assets/images/arrow_left.png';
	imgArrowLeft.classList.add('arrow', 'arrow_left');
	let imgArrowRight=document.createElement('img');
	imgArrowRight.src='assets/images/arrow_right.png';
	imgArrowRight.classList.add('arrow', 'arrow_right');

	imgArrowLeft.addEventListener('click', ()=>{
		//image précédente ou image dernière
		if (count==0){
			count=slides.length-1;
		} 
		else{
			count--;
		}
		afficherSlide(slides[count]);
	})

	imgArrowRight.addEventListener('click', ()=>{
		if (count<slides.length-1){
			afficherSlide(slides[++count]);
		}
		else{
			count=0;
			afficherSlide(slides[count]);
		}
	})

	let banner=document.getElementById('banner');
	banner.appendChild(imgArrowLeft);
	banner.appendChild(imgArrowRight);
} 

function init(){
	afficherSlide(slides[count]);
}

init();