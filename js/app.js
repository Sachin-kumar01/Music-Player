const album = document.querySelector("#album");
const audio = document.querySelector("audio");
const title = document.querySelector("#title");
const artist = document.querySelector("#artist");

const playbtn = document.querySelector("#playbtn");
const pausebtn = document.querySelector("#pausebtn");
const imgbtn = document.querySelector("#imgbtn");

let songs = [
    {
        'album' : 'arjit.jpg',
        'file' : 'savanaayahai.mp3',
        'title' : 'Savan aaya hai',
        'artist' : 'Arjit Singh'
    },
    {
        'album' : 'malik.jpeg',
        'file' : 'Huaajjpahlibaar.mp3',
        'title' : 'Hua hai ajj',
        'artist' : 'Arman Malik'
    },
    {
        'album' : 'neha.avif',
        'file' : 'Barishmetm.mp3',
        'title' : 'Barish me tum',
        'artist' : 'Neha & Rohan'
    },
    {
        'album' : 'dil.jpeg',
        'file' : 'Diltenude.mp3',
        'title' : 'Dil tenu De',
        'artist' : 'Diljit Dosangh'
    }
]

function pl(){
   audio.play()
   playbtn.style.display = "none";
   pausebtn.style.display = "inline";
   imgbtn.style.display = "inline";
}

function pa(){
    audio.pause()
    pausebtn.style.display = "none";
    playbtn.style.display = "inline";
    imgbtn.style.display = "none";
}

let i = 0;
function nextSong(){
    i++;
    if(i==songs.length){
        i=0;
    }
    album.src = `image/${songs[i].album}`;
    audio.src = `music/${songs[i].file}`;
    audio.play();
    title.innerHTML = songs[i].title;
    artist.innerHTML = songs[i].artist;
}


function preSong(){
    i--;
    if(i<0){
        i = songs.length-1;
    }
    album.src = `image/${songs[i].album}`;
    audio.src = `music/${songs[i].file}`;
    audio.play();
    title.innerHTML = songs[i].title;
    artist.innerHTML = songs[i].artist;
}

const rightBtn = document.querySelector("#right");
rightBtn.addEventListener("click", rightSeek);

function rightSeek() {
    if (audio.currentTime + 10 < audio.duration) {
        audio.currentTime += 10;
    } else {
        audio.currentTime = audio.duration;
    }
}

const leftBtn = document.querySelector("#left");
leftBtn.addEventListener("click", leftSeek);

function leftSeek() {
    if (audio.currentTime - 10 >0) {
        audio.currentTime -= 10;
    } else {
        audio.currentTime = 0;
    }
}
