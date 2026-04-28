const socialPlatforms = ["youtube", "instagram", "facebook", "twitter"];
const socialLinks = [
  "https://www.youtube.com",
  "https://www.instagram.com/",
  "https://www.facebook.com/",
  "https://twitter.com/",
];
const socials = document.querySelector("#socials");

socialPlatforms.forEach((platform, index) => {
  const listItem = document.createElement("li");
  const link = document.createElement("a");
  const image = document.createElement("img");

  link.href = socialLinks[index];
  link.target = "_blank";
  image.src = `assets/icon${platform}.png`;
  image.alt = platform;

  link.appendChild(image);
  listItem.appendChild(link);
  socials.appendChild(listItem);
});
