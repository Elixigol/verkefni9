import { search, getArtwork } from "./api";
import { el, empty } from "./elements";
import { sleep } from "./helpers";

/**
 * @param {HTMLElement} artSearcher
 */
export function searchFrom(artSearcher) {
  const statusElement = el("p", {}, "Sláðu inn leitarorð til að byrja.");
  const resultsElement = el("ul");
  const resultElement = el("div", {}, statusElement, resultsElement);

  const inputElement = document.createElement("input");
  inputElement.setAttribute("name", "query");

  /**
   *
   * @param {Event} e Form submit event.
   */
  async function onSubmitHandler(e) {
    e.preventDefault();
    empty(resultsElement);

    let query = inputElement.value;
    let slow = false;
    let error = false;

    if (query.includes("error")) {
      error = true;
      query = query.replace("error", "").trim();
    }
    
    if (query.includes("slow")) {
      slow = true;
      query = query.replace("slow", "").trim();
    }

    statusElement.textContent = `Leita að ${query}...`;

    await sleep(0.5);

    let results = await search(query);

    if (error) {
      results = null;
    }
    
    if (slow) {
      await sleep(2);
    }

    console.log("niðurstöður!", results);

    statusElement.textContent = `Leitarniðurstöður fyrir ${query}:`;

    if (!results) {
      statusElement.textContent = `Villa við leit!`;
      return;
    }

    const data = results.data;

    for (const item of data) {
      const text = item.title;
      const id = item.id;

      const resultItem = el("li", {}, el("a", { href: "/?id=" + id }, text));

      resultsElement.appendChild(resultItem);
    }
  }

  const formElement = el(
    "form",
    { submit: onSubmitHandler },
    el("label", {}, "Leitarorð"),
    inputElement,
    el("button", { type: "submit" }, "Leita")
  );

  artSearcher?.appendChild(formElement);
  artSearcher?.appendChild(resultElement);
}



/**
 * @param {string|number} id
 * @param {HTMLElement} container
 */
export async function showArtworkById(id, container) {
  if (!(container instanceof HTMLElement)) return;

  const status = el("p", {}, `Sæki listaverk ${id}...`);
  
  empty(container);
  container.appendChild(status);
  await sleep(1);

  const result = await getArtwork(id);

  if (!result) {
    status.textContent = "Villa við að sækja listaverk.";
    return;
  }

  const data = result.data || {};
  const config = result.config || {};

  const title = data.title || "Enginn titill.";
  const artist = data.artist_display || "";
  const desc = data.description || data.short_description || "Engin lýsing.";

  const back = el("a", { href: "?" }, "Aftur í leit");
  const titleEl = el("h2", {}, title);
  const artistEl = el("p", {}, artist);

  const info = el("div", { class: "artwork-info" }, titleEl, artistEl);

  let imgEl = null;
  if (config.iiif_url && data.image_id) {
    const src = `${config.iiif_url}/${data.image_id}/full/843,/0/default.jpg`;
    imgEl = el("img", { src: src, alt: data.thumbnail?.alt_text || title });
  } else if (data.thumbnail && data.thumbnail.lqip) {
    imgEl = el("img", { src: data.thumbnail.lqip, alt: title });
  }

  const descEl = el("div", { class: "artwork-desc" });
  if (typeof desc === "string") {
    descEl.innerHTML = desc;
  }

  const wrapper = el("div", { class: "artwork" }, info);
  if (imgEl) wrapper.appendChild(imgEl);
  wrapper.appendChild(descEl);
  wrapper.appendChild(back);

  empty(container);
  container.appendChild(wrapper);
}