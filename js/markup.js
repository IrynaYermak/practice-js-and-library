export function createMurkup(arr) {
  return arr
    .map(
      ({ name, username, phone, id }) =>
        `<li class="list-item" data-id="${id}">
            <p><b>Name: </b>${name} (${username})</p >
            <p><b>Phone: </b>${phone}</p>
    </li>`
    )
    .join("");
}

export function createMurkupFull(arr) {
  return arr
    .map(
      ({ name, username, phone, id, email, address: { city } }) =>
        `<li class="list-item" data-id="${id}">
            <p><b>Name: </b>${name} (${username})</p >
            <p><b>Phone: </b>${phone}</p>
             <p><b>Email: </b>${email}</p>
              <p><b>Address: </b>${city}</p>
              
    </li>`
    )
    .join("");
}
