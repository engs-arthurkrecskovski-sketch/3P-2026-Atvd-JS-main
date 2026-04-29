const texto = document.getElementById('paragrafo');
const corpo = document.body;

document.getElementById('btnCor').addEventListener('click', function() {
    if (texto.style.color === 'red') {
        texto.style.color = ''; 
    } else {
        texto.style.color = 'red';
    }
});


document.getElementById('btnModo').addEventListener('click', function() {
    if (corpo.style.backgroundColor === 'black') {
        corpo.style.backgroundColor = '';
        corpo.style.color = ''; 
    } else {
        corpo.style.backgroundColor = 'black';
        corpo.style.color = 'white'; 
    }
});