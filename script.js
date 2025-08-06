const displayResult = document.getElementById("displayResult");

function appendToDisplay(input) {
  displayResult.value += input;
  displayResult.style.color = "white";
}
function clearDisplay() {
  displayResult.value = "";
  displayResult.style.color = "white";
}
function resultDisplay() {
  displayResult.style.color = "hsla(120, 83%, 47%, 0.84)";
  //   if ((displayResult = "")) {
  //     displayResult.value = "";
  //   } else {
  //     displayResult.value = displayResult.value;
  //   }

  try {
    displayResult.value = eval(displayResult.value);
  } catch (error) {
    displayResult.value = "Error";
  }
}
const changeCol = document.getElementById("changeCol");
// function appendToDisplay() {
// if (appendToDisplay) {
//   displayResult.addEventListener("click", function (event) {
//     changeCol.style.background = "red";
//   });
// }
// }
// function eraseToDisplay() {
//   resultDisplay;
// }
