import { ACCESS_TOKEN, BASE_URL } from "../configuration.js";

// movieId ????

// window.location itu berisi informasi tentang URL saat ini
// console.log(window.location.search);
// ?movieId=12345

const renderMovieDetail = async () => {
    try{
        // 1. Dapetin MovieID
        const movieId = new URLSearchParams(window.location.search).get("movieId");

        const response = await fetch(`${BASE_URL}/movie/${movieId}`, {
            headers : {
                "Authorization" : `Bearer ${ACCESS_TOKEN}`,
            }
        })

        if(!response.ok){
            throw new Error("Failed to fetch movie detail");
        }

        const movie = await response.json();

        document.querySelector("#movie-title").textContent = movie.title;
        document.querySelector("#movie-poster").src = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
        document.querySelector("#movie-overview").textContent = movie.overview;

    }catch(error){
        console.error(error);
    }
}

renderMovieDetail();
