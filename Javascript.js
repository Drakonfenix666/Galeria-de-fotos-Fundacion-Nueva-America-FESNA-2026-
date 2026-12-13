
/// Actualiza los cambios hechos e incluidos console.log como indica la instruccion 3 tipo a
function upDate(previewPic) {
  console.log("Se activo upDate");
  console.log(previewPic.alt);
  console.log(previewPic.src);
  document.getElementById("image").innerHTML = previewPic.alt;
  document.getElementById("image").style.backgroundImage = "url('" + previewPic.src + "')";
}


/// Deshacer los cambios hechos
function unDo() {
  document.getElementById("image").style.backgroundImage = "url('')";
  document.getElementById("image").innerHTML = "Pasar el raton por encima de una imagen para mostrarla aqui";
}
		
	