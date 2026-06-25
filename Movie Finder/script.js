const search_button = document.getElementById("search-btn");
const error_msg = document.getElementById("error-container");


function print_error() {
    console.log("Mahi")
    error_msg.textContent = "Please enter a search term";
    error_msg.classList.remove("hidden")
}

search_button.addEventListener("click", print_error);

async function movie() {
    console.log("mahi")
    const response = await fetch("https://www.omdbapi.com/?i=tt3896198&apikey=9b5090f4")
    const data = await response.json();
    console.log(data);
}

movie();
console.log(data.Search)