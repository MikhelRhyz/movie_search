const apiKey = "cc0edd4f";
const queryInput = document.querySelector("#queryInput");
const searchBtn = document.querySelector("#searchBtn");
const year = document.querySelector("#yearInput");
const movieType = document.querySelector("#typeSelect");
const spinner = document.querySelector("#spinner");
const results = document.querySelector("#results");
const statusBox = document.querySelector("#status");

async function loadMovies(e) {
  e.preventDefault();

  const query = queryInput.value.trim();

  if(!query) return;

  results.innerHTML = "";
  statusBox.textContent = "";
  spinner.classList.remove("d-none");


  try {
    const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(query)}&y=${year.value}&type=${movieType.value}`;
    const res = await fetch(url);
    const data = await res.json();

    spinner.classList.add("d-none");

    if(data.Response === "True"){
      results.innerHTML = data.Search.map(movie => `
        <article class="card card-movie">
          ${movie.Poster !== "N/A"? `<img class="movie-poster" src="${movie.Poster}" alt="${movie.Title} poster">`
          : `<div class="placeholder-poster">No image</div>`}
          <div class="card-body">
            <h5 class="card-title mb-1">${movie.Title} <small class="text-muted">(${movie.Year})</small></h5>
            <p class="mb-1 muted-small">Type: ${movie.Type} | IMDb ID: ${movie.imdbID}</p>
          </div>
        </article>
        `
      ).join("");

    } else {
      statusBox.textContent = `❌ ${data.Error}`;
    }
  } catch (error) {
    console.log(error);
    spinner.classList.add("d-none");
    statusBox.textContent = "⚠️ Network or API error. Please try again.";
  }

  // try {
  //   if (
  //     queryInput.value.trim() !== "" ||
  //     year.value !== "" ||
  //     movieType.value !== ""
  //   ) {
  //     const title = `s=${encodeURIComponent(queryInput.value.trim())}`;
  //     const yearValue = year.value;
  //     const movieTypeValue = movieType.value;

  //     spinner.classList.remove("d-none");

  //     const response = await fetch(
  //       `http://www.omdbapi.com/?apikey=${apiKey}&${title}&y=${yearValue}&type=${movieTypeValue}`
  //     );

  //     const omdbData = await response.json();

  //     spinner.classList.add("d-none");

  //     results.innerHTML = `Title: ${omdbData.Title} 
  //     <br>
  //     Year: ${omdbData.Year} 
  //     <br>
  //     Type: ${omdbData.Type}`;
  //     console.log(omdbData.Title);
  //   }
  // } catch (error) {
  //   console.error("Error: ", error);
  // }
}

searchBtn.addEventListener("click", loadMovies);
