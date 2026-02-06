const buttons = document.querySelectorAll(".animalBtn"); 
const result = document.getElementById("result");
buttons.forEach(function (btn) {
  btn.addEventListener("click", function () {
  const animal = btn.textContent;
    let sound = "";

    if (animal === "犬") {
      sound = "わんわん";
    } else if (animal === "猫") {
      sound = "にゃーん";
    } else if (animal === "鳥") {
      sound = "ぴよぴよ";
    } else if (animal === "カエル") {
      sound = "げろげろ";
    }

    result.textContent = sound;
});
});