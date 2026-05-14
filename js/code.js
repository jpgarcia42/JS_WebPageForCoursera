function upDate(previewPic) {
  let displayDiv = document.getElementById("image");

  // previewPic.src pega o caminho completo da imagem
  displayDiv.style.backgroundImage = "url('" + previewPic.src + "')";
  displayDiv.innerHTML = previewPic.alt;
}

function unDo() {
  let displayDiv = document.getElementById("image");
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.innerHTML = "Hover over an image below to display here.";
}
