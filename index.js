const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2601-FTB-ET-WEB-FT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

let state = {
  allParties: [],
  selectedParty: {},
};

async function getParties() {
  try {
    const res = await fetch(API);
    const { data } = await res.json();
    state.allParties = data;
  } catch {
    throw new Error("API call failed!");
  }
}

async function getParty(id) {
  try {
    const res = await fetch(`${API}/${id}`);
    const { data } = await res.json();
    state.selectedParty = data;
    render();
  } catch {
    throw new Error("API call failed!");
  }
}

function PartyListItem(party) {
  const $li = document.createElement("li");
  if (party.id === state.selectedParty.id) {
    $li.classList.add("selected");
  }
  $li.innerHTML = `<a href='#selected'>${party.name}</a>`;
  $li.addEventListener("click", () => {
    getParty(party.id);
  });
  return $li;
}

function PartyList() {
  const $ul = document.createElement("ul");
  $ul.classList.add("lineup");
  for (const party of state.allParties) {
    $newLI = PartyListItem(party);
    $ul.append($newLI);
  }
  return $ul;
}

function PartyDetails() {
  if (Object.keys(state.selectedParty).length === 0) {
    const $p = document.createElement("p");
    $p.textContent = "Please select a party to learn more.";
    return $p;
  }

  const { id, name, description, date, location } = state.selectedParty;

  const $details = document.createElement("section");
  $details.innerHTML = `
    <h3>${name} #${id}</h3>
    <p>${date}<br />${location}</p>
    <p>${description}</p>
  `;
  return $details;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <PartyList></PartyList>
      </section>
      <section id="selected">
        <h2>Party Details</h2>
        <PartyDetails></PartyDetails>
      </section>
    </main>
  `;
  $app.querySelector("PartyList").replaceWith(PartyList());
  $app.querySelector("PartyDetails").replaceWith(PartyDetails());
}

async function init() {
  await getParties();
  render();
}

init();
