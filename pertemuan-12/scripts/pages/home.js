import { getNowPlayingMovies } from "../data.js"

const movieCardTemplate = (movie) => `<div class="border border-gray-200">
                <a href="detail.html?movieId=${movie.id}">
                    <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="w-full h-96 object-cover">
                    <div class="px-4 py-2">
                        <h2 class="font-bold">${movie.title}</h2>
                    <span class="text-gray-600">${movie.release_date}</span>
                    </div>
                </a>
            </div>`;

const renderNowPlayingMovies = async () => {
    // Now Playing Movies
    const nowPlayingMovies = await getNowPlayingMovies();

    // Render the now playing movies to the UI
    const movieListContainer = document.querySelector("#movie-list");

    nowPlayingMovies.forEach((movie) => {
        movieListContainer.innerHTML += movieCardTemplate(movie);
    })
}

renderNowPlayingMovies();