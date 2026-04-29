const titulo = document.getElementById('titulo');
const botao = document.getElementById('btnAlterar');

botao.addEventListener('click', function() {
   
    if (titulo.textContent === "Texto Inicial") {
        titulo.textContent = "Texto Alterado!";
    } else {
        titulo.textContent = "Texto Inicial";
    }
});