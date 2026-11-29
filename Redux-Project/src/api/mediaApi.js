import axios from "axios";


const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
console.log("KEY:", UNSPLASH_KEY);

const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
console.log("KEY:", PEXELS_KEY);

const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;
console.log("KEY:", GIPHY_KEY);

export async function fetchPhotos(query,page=1,per_page=20){
 const res = await  axios.get('https://api.unsplash.com/search/photos',{
    params: {
        query,
        page,
        per_page,
    },
    headers: {
        Authorization: `Client-ID ${UNSPLASH_KEY}`
    }
 })

 console.log(res);

 return res.data;
}


 export const fetchVideos = async (query, per_page = 20) => {
  const { data } = await axios.get('https://pixabay.com/api/videos/', {
    params: { key: PEXELS_KEY, q: query, per_page },
    // no headers here
  });
  return data.hits;
};



export const fetchGifs = async (query, per_page = 20) => {
  const { data } = await axios.get('https://api.giphy.com/v1/gifs/search', {
    params: { api_key: GIPHY_KEY, q: query, per_page },
    // no headers here
  });
  return data.data;
};




