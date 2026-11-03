import { getNowPlayingMovies } from "./data.js"

const uiHandling = async () => {
    const mobileHamburger = document.querySelector("#mobile-hamburger");
    const menuNavigation = document.querySelector("#menu-navigation");

    mobileHamburger.addEventListener("click", () => {
        const classes = ["hidden", "absolute", "-bottom-34", "bg-white", "w-full", "left-0", "flex-col", "flex", "px-8", "shadow", "py-4"];

        classes.forEach((className) => {
            menuNavigation.classList.toggle(className);
        })

    })

    const nowPlayingMovies = await getNowPlayingMovies();

    // Render the now playing movies to the UI
    const movieListContainer = document.querySelector("#movie-list");

    nowPlayingMovies.forEach((movie) => {
        movieListContainer.innerHTML += `<div class="border border-gray-200">
                <img src="https://image.tmdb.org/t/p/w500${movie.poster_path}" alt="${movie.title}" class="w-full h-96 object-cover">
                <div class="px-4 py-2">
                    <h2 class="font-bold">${movie.title}</h2>
                <span class="text-gray-600">${movie.release_date}</span>
                </div>
            </div>`
    })
}

export { uiHandling }