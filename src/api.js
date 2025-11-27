import axios from "axios";

const options = {
  method: "GET",
  url: "https://shazam-core.p.rapidapi.com/v1/charts/country",
  headers: {
    "x-rapidapi-key": "76682de81bmsh0742d24676274abp176efcjsnfe24c7693d19",
    "x-rapidapi-host": "shazam-core.p.rapidapi.com",
  },
};

export async function getSongsByCountry(country) {
  try {
    const cachedSongs = JSON.parse(localStorage.getItem("songsByCountry"));

    if (cachedSongs) return cachedSongs.slice(0, 20);
    const response = await axios.request({
      ...options,
      params: { country_code: country },
    });
    localStorage.setItem("songsByCountry", JSON.stringify(response.data));
    return response.data.slice(0, 20);
  } catch (error) {
    console.error(error);
  }
}
export async function getSongsByLatest(country) {
  try {
    const cachedSongs = JSON.parse(localStorage.getItem("songsByLatest"));
    if (cachedSongs) return cachedSongs.slice(0, 20);

    const response = await axios.request({
      ...options,
      params: { country_code: country },
      url: "https://shazam-core.p.rapidapi.com/v1/charts/world",
    });
    localStorage.setItem("songsByLatest", JSON.stringify(response.data));
    return response.data.slice(0, 20);
  } catch (error) {
    console.error(error);
  }
};
