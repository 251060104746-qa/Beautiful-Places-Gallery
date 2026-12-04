
function showImage(image) {
    console.log("Image selected");

    let display = document.getElementById("image");

    display.innerHTML = image.alt;
    display.style.backgroundImage = "url('" + image.src + "')";
    display.style.backgroundSize = "cover";
    display.style.backgroundPosition = "center";
    display.style.color = "white";
}

function hideImage() {
    let display = document.getElementById("image");

    display.innerHTML = "Hover over or focus on an image to see it here!";
    display.style.backgroundImage = "none";
    display.style.color = "black";
}

function addTabIndex() {
    console.log("Page loaded - adding tabindex");

    let figures = document.querySelectorAll("figure");

    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute("tabindex", "0");
    }
}
