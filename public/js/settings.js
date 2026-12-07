document.addEventListener("DOMContentLoaded", async () => {
  //console.log("DOM fully parsed and ready!");


  const radioButtons1 = document.querySelectorAll('input[name="options-base-1"]');
  radioButtons1.forEach(radio => {
    radio.addEventListener('change', function () {
      //console.log(`Live change detected! Selected: ${this.id}`);
      localStorage.setItem("roomNumberBackgroundOption", JSON.stringify(this.id));
    });
  });

  // // 2. Optional: Handle instant changes when a user clicks a button
  // const radioButtons2 = document.querySelectorAll('input[name="options-base-2"]');
  // radioButtons2.forEach(radio => {
  //   radio.addEventListener('change', function () {
  //     //console.log(`Live change detected! Selected: ${this.id}`);
  //     localStorage.setItem("cleaningStateSelectionOption", JSON.stringify(this.id));
  //   });
  // });

  const whiteTextOnDarkBackground = document.getElementById('whiteTextOnDarkBackground');
  whiteTextOnDarkBackground.addEventListener('change', function () {
    localStorage.setItem("whiteTextOnDarkBackground", JSON.stringify(this.checked));
  });

  const radioButtons3 = document.querySelectorAll('input[name="options-base-3"]');
  radioButtons3.forEach(radio => {
    radio.addEventListener('change', function () {
      //console.log(`Live change detected! Selected: ${this.id}`);
      localStorage.setItem("cleaningStateColorArea", JSON.stringify(this.id));
    });
  });
  const borderWidthEl = document.getElementById('borderWidth');
  borderWidthEl.addEventListener('change', function () {
    localStorage.setItem("cleaningStateBorderWidth", JSON.stringify(this.value));
  });

  const selectionBorderColorEl = document.getElementById('selectionBorderColor');
  selectionBorderColorEl.addEventListener('change', function () {
    localStorage.setItem("selectionBorderColor", JSON.stringify(this.value));
  });

  const selectionBackgroundColorEl = document.getElementById('selectionBackgroundColor');
  selectionBackgroundColorEl.addEventListener('change', function () {
    localStorage.setItem("selectionBackgroundColor", JSON.stringify(this.value));
  });
});
document.getElementById('settings-nav-button').addEventListener('click', async function () {


  let radioButton1 = JSON.parse(localStorage.getItem("roomNumberBackgroundOption"));

  if (radioButton1) (document.getElementById(radioButton1).checked = true);

  // let radioButton2 = JSON.parse(localStorage.getItem("cleaningStateSelectionOption"));

  // if (radioButton2) (document.getElementById(radioButton2).checked = true);

  let whiteTextOnDarkBackground = JSON.parse(localStorage.getItem("whiteTextOnDarkBackground"));


  if (whiteTextOnDarkBackground) (document.getElementById('whiteTextOnDarkBackground').checked = whiteTextOnDarkBackground);

  let radioButton3 = JSON.parse(localStorage.getItem("cleaningStateColorArea"));

  if (radioButton3) (document.getElementById(radioButton3).checked = true);

  let borderWidthValue = JSON.parse(localStorage.getItem("cleaningStateBorderWidth"));


  if (borderWidthValue) (document.getElementById('borderWidth').value = borderWidthValue);

  let selectionBorderColorValue = JSON.parse(localStorage.getItem("selectionBorderColor"));

  console.log("selectionBorderColorValue", selectionBorderColorValue)

  if (selectionBorderColorValue) (document.getElementById('selectionBorderColor').value = selectionBorderColorValue);

  let selectionBackgroundColorValue = JSON.parse(localStorage.getItem("selectionBackgroundColor"));

  console.log("selectionBackgroundColorValue", selectionBackgroundColorValue)

  if (selectionBackgroundColorValue) (document.getElementById('selectionBackgroundColor').value = selectionBackgroundColorValue);


});