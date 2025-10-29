import { searchFrom, showArtworkById } from "./lib/art.js";

const artSearcher = document.querySelector(".art-searcher");

const id = new URLSearchParams(window.location.search).get("id");

if (artSearcher instanceof HTMLElement) {
  if (id) {
      showArtworkById(id, artSearcher);
  } else {
    searchFrom(artSearcher);
  }
}