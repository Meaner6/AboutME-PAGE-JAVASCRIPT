// Change the font of the body
document.body.style.fontFamily = "Arial, sans-serif";

// Add information
document.getElementById("nickname").textContent = "Clinton";

document.getElementById("favorites").textContent =
    "Web Development, JavaScript, Music";

document.getElementById("hometown").textContent = "Lagos";

// Get all list items
var listItems = document.querySelectorAll("li");

// Add the class "list-item" to each li
for (var i = 0; i < listItems.length; i++) {
    listItems[i].className = "list-item";
}

// Create an image
var image = document.createElement("img");

// Set image source
image.src = "my pic.png";

// Set image width
image.width = 200;

// Add image to the page
document.body.appendChild(image);