var video = document.querySelector(".video");

window.addEventListener("load", function() {
	console.log("Good job opening the window");
	video.src = "assets/marchingband.mov";
	video.autoplay = false;
	video.loop = false;
	document.getElementById("volume").innerHTML = volSlider.value + "%";
});

const playButton = document.getElementById("play");
const volSlider = document.getElementById("slider");

playButton.addEventListener("click", function playVideo(){
	console.log("Play Video");
	video.volume = volSlider.value / 100;
	video.play();
})

const pauseButton = document.getElementById("pause");

pauseButton.addEventListener("click", function pauseVideo(){
	console.log("Pause Video");
	video.pause();
})

volSlider.addEventListener("input", function changeVolume(){
	video.volume = volSlider.value / 100;
	document.getElementById("volume").innerHTML = volSlider.value + "%";
})

const slowButton = document.getElementById("slower");

slowButton.addEventListener("click", function slowDown(){
	let currSpeed = video.playbackRate;
	let newSpeed = currSpeed * 0.9;
	video.playbackRate = newSpeed;
	console.log(newSpeed);
})

const fastButton = document.getElementById("faster");

fastButton.addEventListener("click", function speedUp(){
	let currSpeed = video.playbackRate;
	let newSpeed = currSpeed * (1 / 0.9);
	video.playbackRate = newSpeed;
	console.log(newSpeed);
})

const skipButton = document.getElementById("skip");

skipButton.addEventListener("click", function skipAhead(){
	let currSpot = video.currentTime;
	let newSpot = currSpot + 10;
	if (newSpot > video.duration) {
		video.currentTime = 0;
	}
	else {
		video.currentTime = newSpot;
	}
	console.log(video.currentTime);
})

const muteButton = document.getElementById("mute");

muteButton.addEventListener("click", function muteUnmute(){
	if (video.muted === false) {
		video.muted = true;
		muteButton.innerHTML = "Unmute";
	}
	else {
		video.muted = false;
		muteButton.innerHTML = "Mute";
	}
})

const oldButton = document.getElementById("vintage");
const origButton = document.getElementById("orig");

oldButton.addEventListener("click", function vintageStyle(){
	video.classList.add("oldSchool");
})

origButton.addEventListener("click", function origStyle(){
	video.classList.remove("oldSchool");
})

