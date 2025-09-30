// this code for 1 card

// function userId() {
//   fetch("https://randomuser.me/api/")
//     .then((res) => res.json())
//     .then((data) => {
//       let user = data.results[0];
//       document.querySelectorAll('.photo').src = user.picture.large;
//       document.querySelectorAll('.name').textContent = user.name.first + " " + user.name.last;
//       document.querySelectorAll('.email').textContent = user.email;
//       document.querySelectorAll('.phone').textContent = user.phone;
//       document.querySelectorAll('.location').textContent = user.location.city + " " + user.location.country;
//     });
// }
// userId();

function userId() {
  fetch("https://randomuser.me/api/?results=3")
    .then((res) => res.json())
    .then((data) => {
      let users = data.results;

      let photos = document.querySelectorAll(".photo");
      let names = document.querySelectorAll(".name");
      let emails = document.querySelectorAll(".email");
      let phones = document.querySelectorAll(".phone");
      let locations = document.querySelectorAll(".location");

      users.forEach((user, i) => {
        photos[i].src = user.picture.large;
        names[i].textContent = user.name.first + " " + user.name.last;
        emails[i].textContent = user.email;
        phones[i].textContent = user.phone;
        locations[i].textContent =
          user.location.city + ", " + user.location.country;
      });
    });
}
userId();
