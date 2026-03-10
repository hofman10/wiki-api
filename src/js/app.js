import { SEARCH_API_URL } from "./wiki-urls.js";

// Error messages constants
const ERROR_MESSAGES = {
  empty: "Please enter a search term",
  noResults: "No matches found for your search. Please try again",
  network: "Network error, please check your connection",
  general: "An error occurred, please try again",
};

// DOM element selections and event setup
const searchForm = document.querySelector(".form");
const searchInput = document.querySelector(".form-input");
const resultsContainer = document.querySelector(".results");

// Handle form submission and initiate search
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = searchInput.value.trim();
  if (!value) {
    resultsContainer.innerHTML = `<div class='error'>${ERROR_MESSAGES.empty}</div>`;
    return;
  }
  fetchPages(value);
});

/**
 * Fetches search results from Wikipedia API
 * @param {string} searchValue - The search term
 */
const fetchPages = async (searchValue) => {
  resultsContainer.innerHTML = `<div class='loading'></div>`;
  try {
    const response = await fetch(
      `${SEARCH_API_URL}${encodeURIComponent(searchValue)}`,
    );
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    const results = data.query.search;
    if (results.length < 1) {
      resultsContainer.innerHTML = `<div class='error'>${ERROR_MESSAGES.noResults}</div>`;
      return;
    }
    renderResults(results);
  } catch (error) {
    if (error.message.includes("fetch")) {
      resultsContainer.innerHTML = `<div class='error'>${ERROR_MESSAGES.network}</div>`;
    } else {
      resultsContainer.innerHTML = `<div class='error'>${ERROR_MESSAGES.general}</div>`;
    }
  }
};

/**
 * Renders the search results as HTML
 * @param {Array} list - Array of search results
 */
const renderResults = (list) => {
  const cardsList = list
    .map((item) => {
      const { title, snippet, pageid } = item;
      return `
          <a href="http://en.wikipedia.org/?curid=${pageid}" target="_blank" rel="noopener">
            <h4>${title}</h4>
            <p>${snippet}</p>
          </a>
      `;
    })
    .join("");
  resultsContainer.innerHTML = `<div class="articles">${cardsList}</div>`;
};
