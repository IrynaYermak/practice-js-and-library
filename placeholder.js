// https://jsonplaceholder.typicode.com/

import { createMurkup, createMurkupFull } from "./js/markup.js";
import { fetchFunk } from "./js/fetch.js";
import { handleSubmit } from "./js/eventFunk.js";

export const list = document.querySelector(".list");
export const form = document.querySelector("form");

form.addEventListener("submit", handleSubmit);

fetchFunk()
  .then((users) => {
    list.insertAdjacentHTML("beforeend", createMurkup(users));
  })
  .catch((error) => {
    list.innerHTML = `<p>Something is wrong, please contact support...
            </p>`;
  });
