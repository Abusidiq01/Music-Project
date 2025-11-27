import { initializeSwiper, swiper } from "./main.js";
import { player } from "./player.js";

export let currentSong =
  JSON.parse(localStorage.getItem("currentSong")) || null;
export let currentSongIndex =
  JSON.parse(localStorage.getItem("currentSongIndex")) || null;
export let currentPlayList =
  JSON.parse(localStorage.getItem("currentPlayList")) || null;

export let isPlaying = false;
export const audio = new Audio();
export let isRepeat = JSON.parse(localStorage.getItem("isRepeat")) || false;
export let isMuted = false;
export let currentPlayListElement = null;
export let isShuffled = JSON.parse(localStorage.getItem("isShuffled")) || false;

export function songCard(song, index) {
  return `<div class="swiper-slide h-32 w-32 overflow-hidden rounded ">
   <div class="relative group">
       <img src=${
         song.attributes.artwork.url
       } alt="" class=" size-full h-[142px] object-cover rounded-2xl">
    <span class="size-10 grid place-items-center text-xl cursor-pointer rounded-full bg-white text-lime shadow absolute right-2 bottom-2 z-40 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-0 transition-all" data-song-index="${index}">
    ${
      currentSongIndex == index && isPlaying
        ? `<ion-icon name="pause"></ion-icon>`
        : `<ion-icon name="play"></ion-icon>`
    }      
    
    </span>
    </div>
    <p class="mt-1">${song.attributes.name}</p>
    <p class=" text-sm">${song.attributes.artistName}</p>
</div> `;
} 

export function renderSongCards(el, songs) {
  // console.log(songs);
  el.innerHTML = songs.map((song, index) => songCard(song, index)).join("");

  const playButtons = el.querySelectorAll("span[data-song-index]");

  playButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const songIndex = button.getAttribute("data-song-index");
      const song = songs[songIndex];

      currentPlayList = songs;
      currentPlayListElement = el;

      if (currentSong && currentSong.id == song.id) {
        isPlaying ? audio.pause() : audio.play();
        isPlaying = !isPlaying;
        const footerPnP = document.querySelector("footer #PnP");
        footerPnP.innerHTML = isPlaying
          ? `<ion-icon name="pause"></ion-icon>`
          : `<ion-icon name="play"></ion-icon>`;

        renderSongCards(el, songs);
        initializeSwiper();
        return;
      }

      handlePlaySong(song, songIndex);

      renderSongCards(el, songs);
      initializeSwiper();
    });
  });
}

export function handlePlaySong(song, index) {
  currentSong = song;
  currentSongIndex = index;

  console.log(index);

  const footer = document.querySelector("footer");

  footer.classList.add("flex!");
  footer.innerHTML = player(currentSong, currentSongIndex);

  audio.src = currentSong.attributes.previews[0].url;

  isPlaying = true;
  let play = audio.play();

  if (play !== undefined) {
    play
      .then(() => {
        audio.play();
      })
      .catch((error) => {
        console.log("Error playing audio:", error);
      });
  }
  // initializeSwiper();
  // swiper[0].slideTo(currentSongIndex);
  handleControls();

  const cover = document.querySelector("#cover");
  cover.src = currentSong.attributes.artwork.url.replace(/{w}x{h}/, "500x500");
  // renderSongCards(currentPlayListElement, currentPlayList);
  initializeSwiper();
  const topSong = document.querySelector("#topSong");
  // topSong.forEach((img) => {});

  localStorage.setItem("currentSong", JSON.stringify(currentSong));
  localStorage.setItem("currentSongIndex", JSON.stringify(currentSongIndex));
  localStorage.setItem("currentPlayList", JSON.stringify(currentPlayList));
}

export function handlePauseSong() {
  isPlaying = false;
  audio.pause();
}

export function handleControls() {
  const volume = document.querySelector("#volume");
  const seekbar = document.querySelector("#seekbar");
  const duration = document.querySelector("#duration");
  const counter = document.querySelector("#counter");
  const repeat = document.querySelector("#repeat");
  const mute = document.querySelector("#mute");
  const next = document.querySelector("#next");
  const previous = document.querySelector("#previous");
  const PnP = document.querySelector("#PnP");
  const shuffle = document.querySelector("#shuffle");

  PnP.addEventListener("click", () => {
    if (isPlaying) {
      handlePauseSong();
      // isPlaying = false;
      PnP.innerHTML = `<ion-icon name="play"></ion-icon>`;
    } else {
      audio.play();
      isPlaying = true;
      PnP.innerHTML = `<ion-icon name="pause"></ion-icon>`;
    }
  });

  repeat.addEventListener("click", () => {
    audio.loop = !isRepeat;
    isRepeat = !isRepeat;

    repeat.style.color = isRepeat ? "lime" : "white";
    repeat.style.fontWeight = isRepeat ? "700" : "300";
    localStorage.setItem("isRepeat", JSON.stringify(isRepeat));
  });

  // REPEAT

  audio.onended = () => {
    if (isRepeat) {
      audio.loop = true;
      audio.play();
      return;
    }

    // SHUFFLE

    if (isShuffled) {
      currentSongIndex = Math.floor(Math.random() * currentPlayList.length);
    } else {
      currentSongIndex = +currentSongIndex + 1;
    }

    currentSong = currentPlayList[currentSongIndex];
    handlePlaySong(currentSong, currentSongIndex);
  };

  // NEXT 

  next.addEventListener("click", () => {
    if (isShuffled) {
      currentSongIndex = Math.floor(Math.random() * currentPlayList.length);
    } else {
      currentSongIndex = +currentSongIndex + 1;
    }
    currentSong = currentPlayList[currentSongIndex];
    handlePlaySong(currentSong, currentSongIndex);
  });

  // PREVIOUS 

  if (currentSongIndex == 0) {
    previous.style.opacity = 0.5;
    return;
  }

  // SHUFFLE 

  previous.addEventListener("click", () => {
    if (isShuffled) {
      currentSongIndex = Math.floor(Math.random() * currentPlayList.length);
    } else {
      currentSongIndex = +currentSongIndex - 1;
    }
    currentSong = currentPlayList[currentSongIndex];
    handlePlaySong(currentSong, currentSongIndex);
  });

  // VOLUME CONTROL

  volume.addEventListener("input", (e) => {
    audio.volume = e.target.value;
  });

  // AUDIO SEEKBAR 

  audio.addEventListener("loadedmetadata", (e) => {
    duration.innerText = formatTime(audio.duration);
    seekbar.max = audio.duration;
  });

  // AUDIO TIMEUPDATE & COUNTER

  audio.addEventListener("timeupdate", () => {
    seekbar.value = audio.currentTime;
    counter.innerText = formatTime(audio.currentTime);
    localStorage.setItem("currentTime", JSON.stringify(audio.currentTime));
  });

  // MUTE

  mute.addEventListener("click", () => {
    audio.muted = !isMuted;
    isMuted = !isMuted;
    mute.name = isMuted ? "volume-mute" : "volume-high";
    volume.value = isMuted ? 0 : 0.5;
  });

  // AUDIO SEEKBAR MOUSE DRAG

  seekbar.addEventListener("input", () => {
    audio.currentTime = seekbar.value;
  });
  
  // SHUFFLE 

  if (isShuffled) {
    shuffle.style.color = isShuffled ? "lime" : "white";
    shuffle.style.fontWeight = isShuffled ? "700" : "500";
  }
  shuffle.addEventListener("click", () => {
    isShuffled = !isShuffled;
    shuffle.style.color = isShuffled ? "lime" : "white";
    shuffle.style.fontWeight = isShuffled ? "700" : "500";
    localStorage.setItem("isShuffled", JSON.stringify(isShuffled));
  });
}

export function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60);

  return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
}

export function renderTopSong(el, songs) {
  el.innerHTML = songs
    .map((song, index) => {
      return `
      <div
            class="flex gap-3 items-center p-1.5 rounded-md hover:bg-gray-light group"
          >
            <div class="relative cursor-pointer">
              <img
                src=${song.attributes.artwork.url}
                class="w-20 h-24 object-cover object-top-left rounded-md"
                alt=""
                id="topSong"
              />
              <ion-icon
                name=${
                  currentSongIndex == song.id && isPlaying ? "pause" : "play"
                }
                
                class="hidden group-hover:block absolute top-1/2 left-1/2 -translate-1/2 text-white text-xl" data-song-index=${index}
              ></ion-icon>
            </div>

            <span>
              <p class="text-lg mb-1 text-white">${song.attributes.name}</p>
              <p class="text-sm text-gray-300">${song.attributes.artistName}</p>
            </span>

            <small class="text-white text-base ml-auto">${formatTime(
              song.attributes.durationInMillis / 1000
            )}</small>
      </div>
  
      `;
    })
    .join("");

  const playbtns = el.querySelectorAll("ion-icon");
  playbtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const songIndex = btn.getAttribute("data-song-index");

      currentPlayList = songs;
      let song = songs[songIndex];

      if (currentSong && currentSong.id == song.id) {
        isPlaying ? audio.pause() : audio.play();
        isPlaying = !isPlaying;
        const footerPnP = document.querySelector("footer #PnP");
        footerPnP.innerHTML = isPlaying
          ? `<ion-icon name="pause"></ion-icon>`
          : `<ion-icon name="play"></ion-icon>`;

        // initializeSwiper();
        // console.log(currentSongIndex && songIndex);
        renderTopSong(el, songs);
        return;
      }

      // console.log(currentSongIndex && songIndex);
      handlePlaySong(song, songIndex);
      renderTopSong(el, songs);
    });
  });
}



  // NOTE: ? = return 