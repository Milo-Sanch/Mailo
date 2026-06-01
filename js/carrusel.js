
var imagenes = [
    "img/gatito.jpg",
    "img/perrito.jpg",
    "img/perrito2.jpg",
    "img/jaja.jpg",
    "img/dog.jpg",
]
var i = 0;
document.getElementById("siguiente").addEventListener("click", () => {
    if (i < 4) { i++; }
    document.getElementById("img").setAttribute("src", imagenes[i]);

});

document.getElementById("anterior").addEventListener("click", () => {
    if (i > 0) { i--; }
    document.getElementById("img").setAttribute("src", imagenes[i]);

});