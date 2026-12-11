const helloButton = document.getElementById("helloButton");
const lazyButton = document.getElementById("lazyButton");

function sayHello(b) {
  b.textContent = "Fuck you!";
}

function sayTired(b) {
  b.textContent = "Boss, I'm so tired, I can't work anymore!";
  b.style.backgroundColor = '#85CED1';
  b.style.color = "#FFFFFF";
}

helloButton.addEventListener("click", (e) => sayHello(helloButton));
lazyButton.addEventListener("click", (e) => sayTired(lazyButton));