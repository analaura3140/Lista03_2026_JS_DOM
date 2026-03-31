document.getElementById("btnParagrafo").addEventListener("click", function(){

    var texto = document.getElementById("Paragrafo");

    document.getElementById("inputParagrafo").value = texto.textContent;
});