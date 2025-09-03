//JSON string (not an object)
//just text that follow the JSON format rules
const userJSONData = `
{
    "name" : "Panchali Devindi",
    "title" : "Software Engineering Student",
    "avatarUrl" : "https://pyxis.nymag.com/v1/imgs/51b/28a/622789406b8850203e2637d657d5a0e0c3-avatar-rerelease.rsquare.w400.jpg",
    "bio" : "Student at Asia e University, studying Java, PHP, JavaScript",
    "skills" : ["Java", "Spring", "Springboot", "Angular", "NodeJS"]
}
`;

// Convert the json string into javascript object
const userObject = JSON.parse(userJSONData);
console.log(userObject);

//DOM Elements
const avatarEl = document.getElementById("avatar");
const nameEl = document.getElementById("name");
const titleEl = document.getElementById("title");
const bioEl = document.getElementById("bio");
const skillListEl = document.getElementById("skills");

// update html elements with data from js object
avatarEl.src = userObject.avatarUrl;
avatarEl.alt = `${userObject.name}'s avatar`;
nameEl.textContent = userObject.name;
titleEl.textContent = userObject.title;
bioEl.textContent = userObject.bio;
