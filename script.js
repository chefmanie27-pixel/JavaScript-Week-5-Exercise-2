
// Select DOM Elements
const button1 = document.querySelector("#updateNameBtn");
const button2 = document.querySelector("#updateRoleBtn");
const button3 = document.querySelector("#updateBioBtn");
const button4 = document.querySelector("#toggleStatusBtn");

const heading = document.querySelector("#profileName");
const paragraph1 = document.querySelector("#profileRole");
const paragraph2 = document.querySelector("#profileBio");
const profileCard = document.querySelector("#profileCard");
const toggleStatusBtn = document.querySelector("#toggleStatusBtn");

// 1. Update Name
button1.addEventListener("click", function() {
  const name = prompt("Please enter your name:");

  heading.textContent = name;
  console.log("The name has been updated in the card");
  
});

// 2. Update Role
button2.addEventListener("click", function() {
  const role = prompt("Please enter your role:");
  
  paragraph1.textContent = role;
  console.log("The role has been updated in the card");
  
});

// 3. Update Bio
button3.addEventListener("click", function() {
  const bio = prompt("Please update your profile bio:");
 
  paragraph2.textContent = bio;
  console.log("The bio has been updated in the card");
  
});

// 4. Toggle Status 
toggleStatusBtn.addEventListener("click", function() {

  profileCard.classList.toggle("active-status");
  
  if (profileCard.classList.contains("active-status")) {
    console.log("Profile is now Active");
  } else {
    console.log("Profile is now Inactive");
  }
});
