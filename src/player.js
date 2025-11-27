import { audio } from "./songCard";

export function player(currentSong, currentSongIndex) {
  return `
    
        <section class="max-w-[1200px] mx-auto flex justify-between gap-10 items-center w-full">
            <div class="flex gap-4 items-center">
                <img src="${
                  currentSong.attributes.artwork.url
                }" alt="" class="w-20 h-20 object-cover rounded-xl object-top-left">

                <span>
                    <!-- <p class="">${currentSong.attributes.name}</p> -->
                    ${
                      currentSong.attributes.name.length < 10
                        ? ` <p class="text-sm mt-1 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap">
                          ${currentSong.attributes.name}
                        </p> `
                        : `<marquee class="text-sm mt-1 max-w-40 overflow-hidde text-ellipsis whitespace-nowrap">
                          ${currentSong.attributes.name}
                        </marquee>`
                    }

                    ${
                      currentSong.attributes.artistName.length < 15
                        ? ` <p class="text-sm mt-1 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap">
                          ${currentSong.attributes.artistName}
                        </p> `
                        : `<marquee class="text-sm mt-1 max-w-40 overflow-hidde text-ellipsis whitespace-nowrap">
                          ${currentSong.attributes.artistName}
                        </marquee>`
                    }    
                </span>
            </div>

            <!-- playing -->

            <div class="flex flex-col items-center gap-3">
                <div class="flex gap-8 items-center">
                    
                     <ion-icon name="shuffle-outline" id="shuffle"></ion-icon>
                     <ion-icon name="chevron-back" id="previous"></ion-icon>
                     <div class=" bg-white grid place-items-center size-12 text-lime rounded-full cursor-pointer text-2xl" id="PnP">
                     <ion-icon name="pause" ></ion-icon>
                     </div>
                    <ion-icon name="chevron-forward" id="next"></ion-icon>
                    <ion-icon name="repeat" id="repeat"></ion-icon>
                </div>
                <div class="flex gap-1 w-[500px] items-center">
                    <p id="counter">0.00</p>
                    <input type="range" class="flex-1" step="any" id="seekbar">
                    <p id ="duration">4.53</p>
                </div>
            </div>

              <!-- speaker -->

            <div class="flex items-center gap-2 ">
              <p>Lyrics</p>
              <ion-icon name="volume-high" id="mute"></ion-icon>
              <input type="range" id="volume" min="0" max="1" step="any">
            </div>

        </section>
    
    `;
}
