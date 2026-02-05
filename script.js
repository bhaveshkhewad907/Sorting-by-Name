const users = [
  {
    name: "Ross",
    pic: "https://i.pinimg.com/736x/6a/e8/27/6ae827fcca32bf53c2a286efeb0b145d.jpg",
    bio: "Main character energy | The leader",
  },
  {
    name: "Amisha",
    pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    bio: "Silent chaos in a loud world",
  },
  {
    name: "Arjun",
    pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    bio: "Calm mind, sharp instincts",
  },
  {
    name: "Isha",
    pic: "https://images.unsplash.com/photo-1534528741775-53994a69daeb",
    bio: "Soft heart, strong boundaries",
  },
  {
    name: "Kabir",
    pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
    bio: "Risk taker | Dream chaser",
  },
  {
    name: "Neha",
    pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    bio: "Sunshine mixed with sarcasm",
  },
  {
    name: "Ojas",
    pic: "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    bio: "Low effort, high impact",
  },
  {
    name: "Riya",
    pic: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    bio: "Living gently, dreaming loudly",
  },
  {
    name: "Shaurya",
    pic: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c",
    bio: "Built different, staying real",
  },
  {
    name: "Tanya",
    pic: "https://images.unsplash.com/photo-1548142813-c348350df52b",
    bio: "Confidence is my comfort zone",
  },
  {
    name: "Ved",
    pic: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126",
    bio: "Focused | Unbothered",
  },
  {
    name: "Yash",
    pic: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91",
    bio: "Hustle in silence",
  },
  {
    name: "Zara",
    pic: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04",
    bio: "Bold choices only",
  },
  {
    name: "Ayaan",
    pic: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce",
    bio: "Less talk, more depth",
  },
  {
    name: "Meera",
    pic: "https://images.unsplash.com/photo-1517841905240-472988babdf9",
    bio: "Finding beauty in the ordinary",
  },
];

const container = document.getElementById("usersContainer");
const searchInput = document.getElementById("searchInput");

function showUsers(arr) {
  container.innerHTML = "";

  const fragment = document.createDocumentFragment();

  arr.forEach((user) => {
    const card = document.createElement("div");
    card.className = "user-card";

    const img = document.createElement("img");
    img.src = user.pic;
    img.alt = user.name;
    img.loading = "lazy";

    const info = document.createElement("div");
    info.className = "user-info";

    const userName = document.createElement("h3");
    userName.textContent = user.name;

    const bio = document.createElement("p");
    bio.textContent = user.bio;

    info.appendChild(userName);
    info.appendChild(bio);

    card.appendChild(img);
    card.appendChild(info);

    fragment.appendChild(card);
  });

  container.appendChild(fragment);
}

showUsers(users);

let debounceTimer;

searchInput.addEventListener("input", () => {
  clearTimeout(debounceTimer);

  debounceTimer = setTimeout(() => {
    const value = searchInput.value.toLowerCase().trim();

    const filtered = users.filter((user) =>
      user.name.toLowerCase().startsWith(value),
    );

    showUsers(filtered);
  }, 250);
});
