document.getElementById("changeBtn").addEventListener("click", function () {
  const flexContent = document.getElementById("test");
  if (flexContent.style.flexDirection !== "row") {
    flexContent.style.flexDirection = "row";
    flexContent.style.alignItems = "center";
    flexContent.style.justifyContent = "center";
  } else {
    flexContent.style.flexDirection = "column";
    flexContent.style.alignItems = "flex-start";
  }
});

document.getElementById("titleBtn").addEventListener("click", function () {
  const title = document.getElementById("title");
  title.textContent = "HTML & CSS: Curso práctico avanzado";
});

document.getElementById("styleBtn").addEventListener("click", function () {
  const cardTitle = document.getElementsByClassName("cardTitle");
  const cardText = document.getElementsByClassName("cardText");
  for (let i = 0; i < cardTitle.length; ++i) {
    cardTitle[i].style.color = "blue";
  }

  for (let i = 0; i < cardText.length; ++i) {
    cardText[i].style.fontFamily = "Times New Roman, Times, serif";
  }
});

document.getElementById("imageBtn").addEventListener("click", function () {
  const imagen = document.getElementById("imagen");
  imagen.style.display = "block";
});
