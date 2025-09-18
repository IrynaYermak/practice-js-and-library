import { fetchFunk } from "./fetch.js";
import { createMurkup, createMurkupFull } from "./markup.js";
import { list, form } from "../placeholder.js";

export function handleSubmit(event) {
  event.preventDefault();
  const query = event.target.elements.name.value.trim().toLowerCase();

  fetchFunk()
    .then((res) => {
      let queryItem = res.find(
        ({ name }) => name.toLowerCase().trim() === query
      );
      if (queryItem) {
        list.innerHTML = createMurkupFull([queryItem]);
      } else {
        alert("There is no searching person");
        list.insertAdjacentHTML("beforeend", createMurkup(res));
      }
    })
    .catch((error) => alert(`${error}`))
    .finally(() => form.reset());
}
