import "./style.css";

import { Navigation } from "swiper/modules";
import Swiper from "swiper";
import {
  audio,
  currentSong,
  currentSongIndex,

  handleControls,

  renderSongCards,
  renderTopSong,
} from "./songCard.js";
import { player } from "./player.js";
import "swiper/css";
import "swiper/css/navigation";
import axios from "axios";
import { getSongsByCountry, getSongsByLatest } from "./api.js";

const newRelease = document.querySelector(".swiper-wrapper:first-of-type");
const popular = document.querySelector(".popular .swiper-wrapper");
const top_song = document.querySelector("#top_song");

// isPlaying && player();

export let swiper;
async function getLocation() {
  try {
    // const res = await axios.get(
    //   "https://geo.ipify.org/api/v2/country?apiKey=at_a9DQ36u5Xws0dRBWVaijqDlj2rDbX&i"
    // );
    // const country_code = res.data.location.country;

    const country_code = "US";
    const songs = await getSongsByCountry(country_code);
    const latestSongs = await getSongsByLatest(country_code);

    // console.log(popular ,newRelease, top_song);

    
    renderSongCards(newRelease, latestSongs);
    renderSongCards(popular, songs);
    renderTopSong(top_song, songs.slice(-10));
  } catch (error) {
    console.log(error);
  }
}

getLocation().then(() => {
  initializeSwiper();

  document.addEventListener("DOMContentLoaded", () => {
    if (currentSong) {
      audio.src = currentSong.attributes.previews[0].url;
      const footer = document.querySelector("footer");
      footer.classList.add("flex!");
      footer.innerHTML = player(currentSong, currentSongIndex);

      const cover = document.querySelector("#cover");
      cover.src = currentSong.attributes.artwork.url.replace(
        /{w}x{h}/,
        "500x500"
      );
      handleControls();
      const seekbar = document.querySelector("#seekbar");
      seekbar.value = JSON.parse(localStorage.getItem("currentTime")) || 0;
      audio.currentTime = seekbar.value;

      footer.querySelector(
        "#PnP"
      ).innerHTML = `<ion-icon name="play"></ion-icon>`;
    }
  });
});

export function initializeSwiper() {
  swiper = new Swiper(".swiper", {
    slidesPerView: 6,
    spaceBetween: 30,
    loop: true,
    grabCursor: true,
    modules: [Navigation],
    navigation: {
      nextEl: ".swiper-custom-next",
      prevEl: ".swiper-custom-prev",
    },
  });
}
