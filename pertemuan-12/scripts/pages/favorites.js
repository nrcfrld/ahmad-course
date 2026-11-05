import { MOCKAPI_URL } from "../configuration.js";

const getFavoritesMovies = async () => {
    try{
        const response = await fetch(`${MOCKAPI_URL}/favorites`)

        if(!response.ok){
            throw new Error("Terjadi kesalahan")
        };

        const data = await response.json();
        // [{id, movie_id, data_raw}]

        return data;
    }catch(error){
        console.error(error)
    }
}

const movieCardTemplate = (movie) => `<div class="border border-gray-200">
                <a href="detail.html?movieId=${movie.id}">
                    <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="w-full object-cover">
                    <div class="px-4 py-2">
                        <h2 class="font-bold">${movie.title}</h2>
                    <span class="text-gray-600">${movie.release_date}</span>
                    </div>
                </a>
            </div>`;

const renderMovies = async () => {
    const data = await getFavoritesMovies();
    

    data.forEach((movie) => {
        document.querySelector("#movie-list").innerHTML += movieCardTemplate(movie.data_raw)
    })
}

renderMovies()
