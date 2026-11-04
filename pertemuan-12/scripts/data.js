import { ACCESS_TOKEN, BASE_URL } from "./configuration.js"

const getNowPlayingMovies = async () => {
    try{
        const response = await fetch(BASE_URL + '/movie/now_playing?page=1', {
            headers : {
                "Authorization" : `Bearer ${ACCESS_TOKEN}`,
            }
        });

        if(!response.ok){
            throw new Error("Failed to fetch now playing movies");
        }

        const data = await response.json();

        return data.results;
    }catch(error){
        console.error(error)

        return [];
    }
}

export { getNowPlayingMovies }