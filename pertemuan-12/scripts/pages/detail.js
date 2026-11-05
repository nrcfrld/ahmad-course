import { ACCESS_TOKEN, BASE_URL, MOCKAPI_URL } from "../configuration.js";

// movieId ????

// window.location itu berisi informasi tentang URL saat ini
// console.log(window.location.search);
// ?movieId=12345

let movie = null;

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

        movie = await response.json();

        document.querySelector("#movie-title").textContent = movie.title;
        document.querySelector("#movie-poster").src = `https://image.tmdb.org/t/p/original${movie.poster_path}`;
        document.querySelector("#movie-overview").textContent = movie.overview;
        document.querySelector("#add-to-favorites").textContent = `Add to Favorites`;
    }catch(error){
        console.error(error);
    }
}

const checkIfMovieIsInFavorites = async (movieId) => {
    try{
        const response = await fetch(`${MOCKAPI_URL}/favorites?movie_id=${movieId}`);

        // Jika status selain 200
        if(!response.ok){
            throw new Error("Failed to check if movie is in favorites");
        }

        const data = await response.json();

        // Jika hasilnya kosong
        if(data.length < 1){
            return false;
        }

        return true;
    }catch(error){
        console.error(error);

        return false;
    }
}

document.querySelector("#add-to-favorites").addEventListener("click", async function(){
    // TODO: Insert ke MockAPI
    try{
        document.querySelector("#add-to-favorites").textContent = `Loading...`;
        // Cek Apakah di MockAPI movie_id tersebut sudah ada atau belum
        if(await checkIfMovieIsInFavorites(movie.id)){
            throw new Error("Movie Sudah Pernah Ditambahkan")
        };

        const response = await fetch(`${MOCKAPI_URL}/favorites`, {
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                data_raw: movie,
                movie_id: movie.id,
            })
        })

        if(!response.ok){
            throw new Error("Failed to add movie to favorites");
        }

        document.querySelector("#toaster").classList.remove("-mt-20")
        document.querySelector("#toaster").classList.add("mt-0")

        setTimeout(() => {
            document.querySelector("#toaster").classList.remove("mt-0")
            document.querySelector("#toaster").classList.add("-mt-20")
        }, 1500);
    }catch(error){
        console.error(error);
    }finally {
        document.querySelector("#add-to-favorites").textContent = `Add to Favorites`;
    }
})

renderMovieDetail();
