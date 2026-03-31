document.getElementById("btnRemoverItem").addEventListener("click", function(){
    let lista = document.getElementById("lista1");

    lista.removeChild(lista.lastElementChild);

});