const uiHandling = async () => {
    const mobileHamburger = document.querySelector("#mobile-hamburger");
    const menuNavigation = document.querySelector("#menu-navigation");

    mobileHamburger.addEventListener("click", () => {
        const classes = ["hidden", "absolute", "-bottom-34", "bg-white", "w-full", "left-0", "flex-col", "flex", "px-8", "shadow", "py-4"];

        classes.forEach((className) => {
            menuNavigation.classList.toggle(className);
        })
    })
}

export { uiHandling }