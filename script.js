// var box = document.querySelector("#box");
// var main = document.querySelector("main");
// var h1 = document.querySelector("h1");
// var p1 = document.querySelectorAll("p")[0];
// var p2 = document.querySelectorAll("p")[1];
// var btn = document.querySelector("button");
// var body = document.querySelector("body");
// btn.addEventListener("click", function () {
//   let arr = [
//     {
//       team: "KKR",
//       captain: "Dinesh Karthik",
//       owner: "Shah Rukh Khan",
//       primaryColor: "Purple",
//       secondaryColor: "Gold",
//     },
//     {
//       team: "MI",
//       captain: "Rohit Sharma",
//       owner: "Mukesh Ambani",
//       primaryColor: "Blue",
//       secondaryColor: "Silver",
//     },
//     {
//       team: "RCB",
//       captain: "Faf du Plessis",
//       owner: "Virat Kohli",
//       primaryColor: "Red",
//       secondaryColor: "Black",
//     },
//     {
//       team: "CSK",
//       captain: "MS Dhoni",
//       owner: "N. Srinivasan",
//       primaryColor: "Yellow",
//       secondaryColor: "Blue",
//     },
//     {
//       team: "SRH",
//       captain: "Aiden Markram",
//       owner: "Kalanithi Maran",
//       primaryColor: "Orange",
//       secondaryColor: "Grey",
//     },
//   ];

//   let randomIndex = Math.floor(Math.random() * arr.length);
//   let winner = arr[randomIndex];

//   // box.style.innerHTML = `<h2>${winner.team}</h2>
//   // <p>Captain: ${winner.captain}</p>
//   // <p>Owner: ${winner.owner}</p>
//   // <p>Primary Color: ${winner.primaryColor}</p>
//   // <p>Secondary Color: ${winner.secondaryColor}</p>
//   // `;

//   h1.innerHTML = winner.team;
//   p1.innerHTML = winner.owner;
//   p2.innerHTML = winner.captain;
//   box.style.backgroundColor = winner.primaryColor;

//   body.style.backgroundColor = winner.secondaryColor;
//   console.log(winner);
// });

let main = document.querySelector("main");
let btn = document.querySelector("button");

let arr = [
  "Honesty is the Best policy.",
  "Pratise makes a man perfect",
  "Once time gone never come back",
  "Education is Most Powerful Weapon",
  "Belive in God and His Plan",
  "Take Respect and Give respect",
];

btn.addEventListener("click", function () {
  let a = Math.floor(Math.random() * arr.length);

  var x = Math.floor(Math.random() * 80);
  var y = Math.floor(Math.random() * 80);
  var rot = Math.floor(Math.random() * 366);
  var scl = Math.floor(Math.random() * 3);

  let h1 = document.createElement("h1");

  h1.style.position = "absolute";
  h1.style.left = x + "%";
  h1.style.top = y + "%";
  h1.style.rotate = rot + "deg";
  h1.style.scale = scl;

  h1.innerHTML = arr[a];

  main.append(h1);
});
