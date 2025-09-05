// ---------------- Slideshow ----------------
const imageArray = [
  "img2.jpg", "img1.jpg", "img0.jpg", "img3.jpg", "img4.jpg",
  "img11.jpg", "img12.jpg", "img13.jpg", "img14.jpg", "img15.jpg", "img16.jpg"
];
let slider = document.getElementById("carousel");
let imageIndex = 0;

function sliding() {
  slider.style.backgroundImage = `url(${imageArray[imageIndex]})`;
  imageIndex = (imageIndex + 1) % imageArray.length;
  setTimeout(sliding, 10000);
}
window.addEventListener("load", sliding);

// ---------------- Character Search ----------------
const CharacterName = document.getElementById("character");
const SearchCharacter = document.getElementById("SearchCharacter");
const charactersContainer = document.getElementById("charcters");

CharacterName.addEventListener("keyup", e => e.key === "Enter" && searchCharacter());
SearchCharacter.addEventListener("click", searchCharacter);

function searchCharacter() {
  if (!CharacterName.value.trim()) {
    document.getElementById("Warning1").innerText = "*Please Enter the Character Name";
    return;
  }
  document.getElementById("Warning1").innerText = "";
  fetchCharacter(CharacterName.value.trim());
}

async function fetchCharacter(name) {
  removePreviousCharacter();
  try {
    const res = await fetch(`http://localhost:5000/api/characters?nameStartsWith=${encodeURIComponent(name)}`);
    const data = await res.json();
    if (!data.data?.results?.length) {
      charactersContainer.innerHTML = "<p>No characters found.</p>";
      return;
    }
    displayCharacters(data.data.results);
  } catch (err) {
    document.getElementById("Warning1").innerText = err;
  }
}

function displayCharacters(results) {
  CharacterName.value = "";
  results.forEach(result => {
    if (!result.thumbnail.path.includes("image_not_available")) {
      const characterBox = document.createElement("div");
      const imgDiv = document.createElement("div");
      const detailsDiv = document.createElement("div");
      const name = document.createElement("p");
      const id = document.createElement("p");

      imgDiv.className = "img-0";
      imgDiv.style.backgroundImage = `linear-gradient(to bottom, transparent 55%, black), url(${result.thumbnail.path}/portrait_uncanny.jpg)`;

      name.innerText = result.name;
      id.innerText = "ID: " + result.id;

      detailsDiv.className = "details";
      detailsDiv.append(name, id);

      characterBox.className = "character";
      characterBox.append(imgDiv, detailsDiv);

      charactersContainer.appendChild(characterBox);
    }
  });
}

function removePreviousCharacter() {
  charactersContainer.innerHTML = "";
}

// ---------------- Comics Search ----------------
const ComicName = document.getElementById("Comic-title-input");
const SearchComicByTitle = document.getElementById("SearchComicByTitle");
const ComicByID = document.getElementById("Comic-id-input");
const SearchComicByID = document.getElementById("SearchComicByID");
const ComicContainer = document.querySelector(".comics");

ComicName.addEventListener("keyup", e => e.key === "Enter" && searchComicByTitle());
SearchComicByTitle.addEventListener("click", searchComicByTitle);

ComicByID.addEventListener("keyup", e => e.key === "Enter" && searchComicByID());
SearchComicByID.addEventListener("click", searchComicByID);

function searchComicByTitle() {
  if (!ComicName.value.trim()) {
    document.getElementById("Warning2").innerText = "*Please Enter the Comic Name";
    return;
  }
  document.getElementById("Warning2").innerText = "";
  fetchComics(`titleStartsWith=${encodeURIComponent(ComicName.value.trim())}`);
}

function searchComicByID() {
  if (!ComicByID.value.trim()) {
    document.getElementById("Warning2").innerText = "*Please Enter the Comic ID";
    return;
  }
  document.getElementById("Warning2").innerText = "";
  fetchComics(`titleStartsWith=${encodeURIComponent(ComicByID.value.trim())}`);
}

async function fetchComics(query) {
  removePreviousComics();
  try {
    const res = await fetch(`http://localhost:5000/api/comics?${query}`);
    const data = await res.json();
    if (!data.data?.results?.length) {
      ComicContainer.innerHTML = "<p>No comics found.</p>";
      return;
    }
    displayComics(data.data.results);
  } catch (err) {
    document.getElementById("Warning2").innerText = err;
  }
}

function displayComics(results) {
  ComicName.value = "";
  ComicByID.value = "";
  results.forEach(result => {
    if (!result.thumbnail.path.includes("image_not_available")) {
      const comicBox = document.createElement("div");
      const comicImg = document.createElement("div");
      const detailsDiv = document.createElement("div");
      const ComicTitle = document.createElement("p");
      const ComicISBN = document.createElement("p");
      const comicUPC = document.createElement("p");

      comicImg.className = "img-0";
      comicImg.style.backgroundImage = `linear-gradient(to bottom, transparent 55%, black), url(${result.thumbnail.path}/portrait_uncanny.jpg)`;

      ComicTitle.innerText = result.title;
      comicUPC.innerText = "UPC: " + (result.upc || "Not Available");
      ComicISBN.innerText = "ISBN: " + (result.isbn || "Not Available");

      detailsDiv.className = "details";
      detailsDiv.append(ComicTitle, comicUPC, ComicISBN);

      comicBox.className = "comic";
      comicBox.append(comicImg, detailsDiv);

      ComicContainer.appendChild(comicBox);
    }
  });
}

function removePreviousComics() {
  ComicContainer.innerHTML = "";
}

// ---------------- Comics by UPC / ISBN ----------------
const upcInput = document.getElementById("UPC-input");
const isbnInput = document.getElementById("ISBN-input");
const SearchComicByUPC = document.getElementById("SearchComicByUPC");
const SearchComicByISBN = document.getElementById("SearchComicByISBN");
const descriptionContainer = document.querySelector(".description");

upcInput.addEventListener("keyup", e => e.key === "Enter" && searchUPC());
SearchComicByUPC.addEventListener("click", searchUPC);
isbnInput.addEventListener("keyup", e => e.key === "Enter" && searchISBN());
SearchComicByISBN.addEventListener("click", searchISBN);

function searchUPC() {
  if (!upcInput.value.trim()) {
    document.getElementById("Warning3").innerText = "*Please Enter the UPC ID";
    return;
  }
  document.getElementById("Warning3").innerText = "";
  fetchDescription(`upc=${encodeURIComponent(upcInput.value.trim())}`);
}

function searchISBN() {
  if (!isbnInput.value.trim()) {
    document.getElementById("Warning3").innerText = "*Please Enter the ISBN ID";
    return;
  }
  document.getElementById("Warning3").innerText = "";
  fetchDescription(`isbn=${encodeURIComponent(isbnInput.value.trim())}`);
}

async function fetchDescription(query) {
  clearDescription();
  try {
    const res = await fetch(`http://localhost:5000/api/comics?${query}`);
    const data = await res.json();
    if (!data.data?.results?.length) {
      descriptionContainer.innerHTML = "<p>No data found.</p>";
      return;
    }
    displayDescription(data.data.results[0]);
  } catch (err) {
    document.getElementById("Warning3").innerText = err;
  }
}

function displayDescription(result) {
  const imgDiv = document.createElement("div");
  imgDiv.className = "img-0";
  imgDiv.style.backgroundImage = `linear-gradient(to bottom, transparent 55%, black), url(${result.thumbnail.path}/portrait_uncanny.jpg)`;

  const detailsDiv = document.createElement("div");
  detailsDiv.className = "description-details";
  const title = document.createElement("h2");
  const desc = document.createElement("p");

  title.innerText = result.title;
  desc.innerHTML = result.description || "Sorry, Not Available 🥲";

  detailsDiv.append(title, desc);

  const comicDesc = document.createElement("div");
  comicDesc.className = "comic-img";
  comicDesc.appendChild(imgDiv);

  descriptionContainer.append(comicDesc, detailsDiv);
}

function clearDescription() {
  descriptionContainer.innerHTML = "";
}
