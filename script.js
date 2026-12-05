console.log("PaperNest Website Loaded");
const form = document.getElementById("contactForm");

if(form){

    form.addEventListener("submit", function(event){

        alert("Thank you for contacting PaperNest!");

    });
}
function searchProducts() {

    alert("Search functionality would be implemented here.");

}
function addToCart() {
    alert("Item added to cart successfully!");
}

function searchProducts() {

    let searchTerm = document
        .getElementById("searchBox")
        .value
        .toLowerCase();

    if(searchTerm.includes("pen")){

        window.location.href = "pens.html";

    }
    else if(searchTerm.includes("notebook")){

        window.location.href = "notebooks.html";

    }
    else if(searchTerm.includes("art")){

        window.location.href = "art.html";

    }
    else if(searchTerm.includes("office")){

        window.location.href = "office.html";

    }
    else{

        alert("No matching products found.");

    }
}
let cartCount = 0;

function addToCart() {

    cartCount++;

    document.getElementById("cartCount").textContent =
        cartCount;

    alert("Item added to cart successfully!");

}