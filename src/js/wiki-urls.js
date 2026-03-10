/** API URL constants for Wikipedia integration */

export const SEARCH_API_URL =
  "https://en.wikipedia.org/w/api.php?action=query&list=search&srlimit=20&format=json&origin=*&srsearch=";

// list=search - perform a full text search
// srsearch="inputValue" - search for page titles or content matching this value.
// srlimit=20 How many total pages to return.
// format=json json response
// "origin=*" fix cors errors

export const ARTICLE_URL_TEMPLATE = "http://en.wikipedia.org/?curid=${pageid}";
