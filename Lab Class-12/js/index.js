function buttonClicked() {
  alert("Button clicked!");
}

function paraClick() {
  var text = document.getElementById("paraId");
  text.innerHTML = "This is a paragraph that has been changed by JavaScript!";
}

function imageClick() {
  var image = document.querySelector("#imgId");
  image.src = "images/download.jpeg";
}