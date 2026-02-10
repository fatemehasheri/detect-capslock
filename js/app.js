const capsLockCircle = document.querySelector(".circle");
const outputResult = document.querySelector(".output-result");

document.body.addEventListener("keyup", function (event) {
  const isCapsLockOn = event.getModifierState("CapsLock");

  if (isCapsLockOn) {
    capsLockCircle.classList.add("enable");
  } else {
    capsLockCircle.classList.remove("enable");

    if (event.key === "Backspace") {
      const text = outputResult.innerHTML.split("");
      text.pop();

      outputResult.innerHTML = text.join("");
    } else {
      if (event.key !== "CapsLock") {
        outputResult.innerHTML += event.key;
      }
    }
  }
});
