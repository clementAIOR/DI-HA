// Week 5, Day 3 — Exercise XP: RoboFriends
// Robot data (standard 10-user RoboFriends dataset).
const robots = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz", image: "https://robohash.org/1?size=240x240" },
  { id: 2, name: "Ervin Howell", username: "Antonette", email: "Shanna@melissa.tv", image: "https://robohash.org/2?size=240x240" },
  { id: 3, name: "Clementine Bauch", username: "Samantha", email: "Nathan@yesenia.net", image: "https://robohash.org/3?size=240x240" },
  { id: 4, name: "Patricia Lebsack", username: "Karianne", email: "Julianne.OConner@kory.org", image: "https://robohash.org/4?size=240x240" },
  { id: 5, name: "Chelsey Dietrich", username: "Kamren", email: "Lucio_Hettinger@annie.ca", image: "https://robohash.org/5?size=240x240" },
  { id: 6, name: "Mrs. Dennis Schulist", username: "Leopoldo_Corkery", email: "Karley_Dach@jasper.info", image: "https://robohash.org/6?size=240x240" },
  { id: 7, name: "Kurtis Weissnat", username: "Elwyn.Skiles", email: "Telly.Hoeger@billy.biz", image: "https://robohash.org/7?size=240x240" },
  { id: 8, name: "Nicholas Runolfsdottir V", username: "Maxime_Nienow", email: "Sherwood@rosamond.me", image: "https://robohash.org/8?size=240x240" },
  { id: 9, name: "Glenna Reichert", username: "Delphine", email: "Chaim_McDermott@dana.io", image: "https://robohash.org/9?size=240x240" },
  { id: 10, name: "Clementina DuBuque", username: "Moriah.Stanton", email: "Rey.Padberg@karina.biz", image: "https://robohash.org/10?size=240x240" }
];

// The HTML already contains these elements.
const searchInput = document.getElementById("search");
const robotContainer = document.getElementById("robot-container");
const resultCount = document.getElementById("result-count");
const emptyMessage = document.getElementById("empty-message");

// Turn each robot object into a card and display the cards.
const displayRobots = (robotList) => {
  robotContainer.replaceChildren(); // Clear the old search results.

  const cards = robotList.map(({ id, name, username, email, image }) => {
    // Object destructuring extracts the five properties above.
    const card = document.createElement("article");
    card.className = "robot-card";

    const portrait = document.createElement("div");
    portrait.className = "robot-portrait";

    const robotImage = document.createElement("img");
    robotImage.alt = `Portrait of ${name}`;
    robotImage.loading = "lazy";

    // A placeholder appears if the external image cannot be loaded.
    const fallback = document.createElement("span");
    fallback.className = "robot-fallback";
    fallback.textContent = "🤖";
    fallback.setAttribute("aria-hidden", "true");
    fallback.hidden = true;

    robotImage.addEventListener("error", () => {
      robotImage.hidden = true;
      fallback.hidden = false;
    }, { once: true });
    robotImage.src = image;
    portrait.append(robotImage, fallback);

    const idLabel = document.createElement("p");
    idLabel.className = "robot-id";
    idLabel.textContent = `ROBOT #${String(id).padStart(2, "0")}`;

    const title = document.createElement("h3");
    title.textContent = name;

    const handle = document.createElement("p");
    handle.className = "robot-username";
    handle.textContent = `@${username}`;

    const contact = document.createElement("p");
    contact.className = "robot-email";
    contact.textContent = email;

    card.append(portrait, idLabel, title, handle, contact);
    return card;
  });

  cards.forEach((card) => robotContainer.appendChild(card));
  resultCount.textContent = `${robotList.length} of ${robots.length} robots`;
  emptyMessage.hidden = robotList.length !== 0;
};

// Search for robots by name, case-insensitively, as the user types.
searchInput.addEventListener("input", (event) => {
  const searchTerm = event.target.value.trim().toLowerCase();
  const filteredRobots = robots.filter(({ name }) =>
    name.toLowerCase().includes(searchTerm)
  );
  displayRobots(filteredRobots);
});

// Display the complete robot directory when the page first loads.
displayRobots(robots);
