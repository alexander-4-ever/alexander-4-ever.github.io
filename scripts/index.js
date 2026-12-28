//@ts-check

/** @param {string} className */
function registerTileEventsFor(className) {
    const tiles = /** @type {HTMLElement[]} */(Array.from(document.getElementsByClassName(`${className} Tile`)));
    const upsideTile = tiles.find(val => val.classList.contains("Upside"));
    const downsideTile = tiles.find(val => val.classList.contains("Downside"));

    if (upsideTile && downsideTile) {
        upsideTile.addEventListener("click", () => {
            upsideTile.style.transition = "transform 1s ease-in";
            upsideTile.classList.add("out");
            downsideTile.style.transition = "transform 1s ease-out 1s";
            downsideTile.classList.add("in");
        });

        downsideTile.addEventListener("click", () => {
            downsideTile.style.transition = "transform 1s ease-in";
            downsideTile.classList.remove("in");
            upsideTile.style.transition = "transform 1s ease-out 1s";
            upsideTile.classList.remove("out");
        });
    }
}

window.addEventListener("load", () => {
    registerTileEventsFor("KovrazhkinLogo");
    registerTileEventsFor("ClamshellLogo");
});
