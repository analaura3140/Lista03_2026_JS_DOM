document.getElementById("btnTitulo").addEventListener("click", function(){
    let texto = document.getElementById("Titulo");
    document.getElementById("inputTitulo").value = texto.textContent;
});