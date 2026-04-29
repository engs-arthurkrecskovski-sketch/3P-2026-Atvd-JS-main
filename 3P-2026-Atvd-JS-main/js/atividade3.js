const input = document.getElementById('itemInput');
const lista = document.getElementById('minhaLista');

document.getElementById('btnAdicionar').addEventListener('click', function() {
    

    if (input.value.trim() !== "") {
        
        
        const li = document.createElement('li');
        li.innerText = input.value;

       
        lista.appendChild(li);

        
        input.value = "";
    }
});