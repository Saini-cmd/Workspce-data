console.log('SPATIFY');
let currentSong = new Audio();
let songs = [];
let songNames = [];
let currentFolder;



async function displayPlaylists() {
    let qry = await fetch(`songs/`);
    let ans = await qry.text();
    let tray = document.createElement('div');
    tray.innerHTML = ans;
    let values = tray.getElementsByTagName('a');
    let arr = Array.from(values);

    let cardBox = document.querySelector('.cards');
    for (let i = 0; i < arr.length; i++) {
        let element = arr[i];
        if (element.href.includes('songs/') && !element.href.includes('.htaccess')) {
            let x = element.href.split('/songs/')[1];
            let folder = x.replaceAll('%20', ' ');

            let a = await fetch(`songs/${folder}/info.json`);
            let data = await a.json();

            cardBox.insertAdjacentHTML('beforeend',
                `<div class="card" data-folder="${folder}">
                    <img src="songs/${folder}/cover.jpg" alt="cover">
                    <p>${data.title}</p>
                    <span>${data.description}</span>
                    <div class="card-play">
                        <img src="img/play2.svg" alt="play">
                    </div>
                </div>`
            );
        }
    }

    Array.from(document.getElementsByClassName('card')).forEach(e => {
        e.addEventListener('click', async item => {
            select(e);
            songs = [];
            songNames = [];
            document.querySelector('.list').innerHTML = '';
            await getSongs(item.currentTarget.dataset.folder);
            playMusic(songNames[0]);
            document.querySelector('.list').firstElementChild.style.borderColor = 'white';
        });
    });
}



function select(card) {
    Array.from(document.getElementsByClassName('card')).forEach(e => {
        if (e != card) {
            e.style.backgroundColor = 'transparent';
        }
        else {
            e.style.backgroundColor = 'rgb(36, 36, 36)';
        }
    });
}



async function getSongs(folder) {
    currentFolder = folder;
    let qry = await fetch(`songs/${folder}/`);
    let ans = await qry.text();
    let tray = document.createElement('div');
    tray.innerHTML = ans;

    let values = tray.getElementsByTagName('a');
    for (let i = 0; i < values.length; i++) {
        let element = values[i];
        if (element.href.endsWith('.mp3')) {
            let sng = 'songs/' + element.href.split('/songs/')[1];
            songs.push(sng);
        }
    }

    let list = document.querySelector('.list');
    for (let song of songs) {
        let fName = `${folder.replaceAll(' ', '%20')}/`;
        let sName = song.split(fName)[1].replaceAll('%20', ' ');
        songNames.push(sName);

        list.insertAdjacentHTML('beforeend',
            `<li>
                <img src="img/song.svg" alt="song">
                <p>${sName}</p>
                <img src="img/play3.svg" alt="play" class="list-play">
            </li>`
        );
    }

    Array.from(list.children).forEach(e => {
        e.addEventListener('click', () => {
            playMusic(e.querySelector('p').innerHTML);
            isPlaying();
        });
    });
}



function playMusic(track, pause = false) {
    currentSong.src = `songs/${currentFolder}/` + track;
    if (!pause) {
        currentSong.play();
        document.getElementById('play').src = 'img/pause.svg';
    }
    document.querySelector('.name').innerHTML = track;
    document.querySelector('.seek').firstElementChild.innerHTML = '00:00 / 00:00';
    document.querySelector('.vol').lastElementChild.value = currentSong.volume * 100;
}



function isPlaying() {
    let list = document.querySelector('.list');
    Array.from(list.children).forEach(e => {
        e.style.borderColor = 'transparent';
    });

    let val = 'songs/' + currentSong.src.split('/songs/')[1];
    let index = songs.indexOf(val);
    Array.from(list.children).forEach(e => {
        if (e.querySelector('p').innerHTML == songNames[index]) {
            e.style.borderColor = 'white';
        }
    });
}



function secondsToMinutesSeconds(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    const formattedMinutes = String(minutes).padStart(2, '0');
    const formattedSeconds = String(remainingSeconds).padStart(2, '0');

    return `${formattedMinutes}:${formattedSeconds}`;
}



async function main() {
    displayPlaylists();

    document.querySelector('.logo').addEventListener('click', () => {
        let x = document.querySelector('.btns');
        x.style.right = '0%';
    });

    document.querySelector('.menu').addEventListener('click', () => {
        let y = document.querySelector('.left');
        let z = document.querySelector('.player');
        y.style.right = '0%';
        z.style.right = '2%';
    });

    document.querySelector('.c1').addEventListener('click', () => {
        let x = document.querySelector('.btns');
        x.style.right = '105%';
    });

    document.querySelector('.c2').addEventListener('click', () => {
        let y = document.querySelector('.left');
        let z = document.querySelector('.player');
        y.style.right = '100%';
        z.style.right = '100%';
    });

    currentSong.addEventListener('timeupdate', () => {
        document.querySelector('.time').innerHTML = `${secondsToMinutesSeconds(currentSong.currentTime)} / ${secondsToMinutesSeconds(currentSong.duration)}`;
        document.querySelector('.complete').style.width = (currentSong.currentTime / currentSong.duration) * 100 + '%';

        if (currentSong.currentTime == currentSong.duration) {
            let val = 'songs/' + currentSong.src.split('/songs/')[1];
            let index = songs.indexOf(val);
            let next = (index + 1) % songs.length;
            playMusic(songNames[next]);
            isPlaying();
        }
    });

    document.getElementById('play').addEventListener('click', e => {
        if (currentSong.paused) {
            currentSong.play();
            e.target.src = 'img/pause.svg';
        }
        else {
            currentSong.pause();
            e.target.src = 'img/play1.svg';
        }
    });

    document.querySelector('.seeker').addEventListener('click', e => {
        let pcent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        currentSong.currentTime = (currentSong.duration * pcent) / 100;
        document.querySelector('.complete').style.width = pcent + '%';
    });

    document.getElementById('prev').addEventListener('click', () => {
        let val = 'songs/' + currentSong.src.split('/songs/')[1];
        let index = songs.indexOf(val);
        let next = (songs.length + index - 1) % songs.length;
        playMusic(songNames[next]);
        isPlaying();
    });

    document.getElementById('nxt').addEventListener('click', () => {
        let val = 'songs/' + currentSong.src.split('/songs/')[1];
        let index = songs.indexOf(val);
        let next = (index + 1) % songs.length;
        playMusic(songNames[next]);
        isPlaying();
    });

    document.getElementById('volm').addEventListener('click', e => {
        let bar = document.querySelector('.vol').lastElementChild;
        if (e.target.src.includes('volume.svg')) {
            e.target.src = 'img/mute.svg';
            currentSong.volume = 0;
            bar.value = 0;
        }
        else {
            e.target.src = 'img/volume.svg';
            currentSong.volume = 0.5;
            bar.value = 50;
        }
    });

    document.querySelector('.vol').lastElementChild.addEventListener('change', e => {
        currentSong.volume = parseInt(e.target.value) / 100;
        if (currentSong.volume > 0) {
            document.getElementById('volm').src = 'img/volume.svg';
        }
        else if (currentSong.volume == 0) {
            document.getElementById('volm').src = 'img/mute.svg';
        }
    });
}

main();