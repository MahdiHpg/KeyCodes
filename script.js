let $ = document;

let inputKeyCodes = $.getElementById("inputKeyCodes");
let keyWordDetails = $.querySelector(".keyWordDetails");
let keyWordTitle = $.querySelectorAll(".keyWordTitle");
let keyWordLocation = $.querySelector(".keyWordLocation");
let keyWordWhich = $.querySelector(".keyWordWhich");
let keyWordCode = $.querySelector(".keyWordCode");

function inputKeyCodesHandler(e) {
  e.preventDefault();
  console.log(e);
  inputKeyCodes.style.display = "none";
  keyWordDetails.style.display = "flex";

  keyWordTitle.forEach((elem) => {
    elem.innerHTML = e.code;
  });

  keyWordLocation.innerHTML = e.location;
  keyWordWhich.innerHTML = e.which;
  keyWordCode.innerHTML = e.code;
}

$.body.addEventListener("keydown", inputKeyCodesHandler);
