console.log("welcome to spotify");

let songindex = 0;

// ❌ removed wrong path + duplicate declaration
let audioelement = new Audio("songs/1.mp3"); 

let masterplay = document.getElementById('masterplay');
let myprogressbar = document.getElementById('myprogressbar');
let gif = document.getElementById("gif");

// 🎵 SONG LIST (10 songs)
let songs = [
    {songname:"songs 1", filepath:"songs/1.mp3", coverpath:"covers/1.jpg"},
    {songname:"songs 2", filepath:"songs/2.mp3", coverpath:"covers/2.jpg"},
    {songname:"songs 3", filepath:"songs/3.mp3", coverpath:"covers/3.jpg"},
    {songname:"songs 4", filepath:"songs/4.mp3", coverpath:"covers/4.jpg"},
    {songname:"songs 5", filepath:"songs/5.mp3", coverpath:"covers/5.jpg"},
    {songname:"songs 6", filepath:"songs/6.mp3", coverpath:"covers/6.jpg"},
    {songname:"songs 7", filepath:"songs/7.mp3", coverpath:"covers/7.jpg"},
    {songname:"songs 8", filepath:"songs/8.mp3", coverpath:"covers/8.jpg"},
    {songname:"songs 9", filepath:"songs/9.mp3", coverpath:"covers/9.jpg"},
    {songname:"songs 10", filepath:"songs/10.mp3", coverpath:"covers/10.jpg"},
];

// ▶️ PLAY / PAUSE
masterplay.addEventListener('click', () => {
    if (audioelement.paused || audioelement.currentTime <= 0) {
        audioelement.src = songs[songindex].filepath;
        audioelement.play();

        masterplay.classList.remove('fa-play-circle');
        masterplay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } 
    else {
        audioelement.pause();

        masterplay.classList.remove('fa-pause-circle');
        masterplay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// ⏱️ UPDATE PROGRESS BAR
audioelement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioelement.currentTime / audioelement.duration) * 100);
    myprogressbar.value = progress;
});

// 🎚️ SEEK BAR (drag)
myprogressbar.addEventListener('change', () => {
    audioelement.currentTime = myprogressbar.value * audioelement.duration / 100;
    
});

// ⏭️ NEXT BUTTON
document.getElementById('next').addEventListener('click', () => {
    songindex = (songindex + 1) % songs.length;

    audioelement.src = songs[songindex].filepath;
    audioelement.currentTime = 0;
    audioelement.play();
}); 

// ⏮️ PREVIOUS BUTTON
document.getElementById('previous').addEventListener('click', () => {
    songindex = (songindex - 1 + songs.length) % songs.length;

    audioelement.src = songs[songindex].filepath;
    audioelement.currentTime = 0;
    audioelement.play();
});