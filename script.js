const apiKey = "cc0edd4f";
const queryInput = document.querySelector("#queryInput");
const searchBtn = document.querySelector("#searchBtn");
const year = document.querySelector("#yearInput");
const movieType = document.querySelector("#typeSelect");
const spinner = document.querySelector("#spinner");
const results = document.querySelector("#results");

async function loadMovies(e) {
  e.preventDefault();
  try {
    if (
      queryInput.value.trim() !== "" ||
      year.value !== "" ||
      movieType.value !== ""
    ) {
      const title = `t=${queryInput.value}`;
      const yearValue = year.value;
      const movieTypeValue = movieType.value;

      spinner.classList.remove("d-none");

      const response = await fetch(
        `http://www.omdbapi.com/?apikey=${apiKey}&${title}&y=${yearValue}&type=${movieTypeValue}`
      );

      const omdbData = await response.json();

      await spinner.classList.add("d-none");

      results.innerHTML = `Title: ${omdbData.Title} 
      <br>
      Year: ${omdbData.Year} 
      <br>
      Type: ${omdbData.Type}`;
      console.log(omdbData.Title);
    }
  } catch (error) {
    console.error("Error: ", error);
  }
}

searchBtn.addEventListener("click", loadMovies);
