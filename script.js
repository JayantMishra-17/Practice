let input = document.getElementById("inputTask");
let btns = document.querySelectorAll("button");

let string = "";
let arr = Array.from(btns);
arr.forEach((button) => {
  button.addEventListener("click", (e) => {
    const btnValue = e.target.innerHTML;
    if (btnValue == "=") {
      try {
        if (btnValue !== "") {
          string = eval(string);
          input.value = string;
        }
      } catch (error) {
        string = "error";
        input.value = string;
      }
    } else if (btnValue == "AC") {
      string = "";
      input.value = string;
    } else if (btnValue == "DEL") {
      string = string.substring(0, string.length - 1);
      input.value = string;
    } else {
      string = string + btnValue;
      input.value = string;
    }
  });
});
