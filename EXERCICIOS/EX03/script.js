document.getElementById("btnCurso").addEventListener("click", function(){
    let primeiroItem = document.querySelector("li").textContent;
    document.getElementById("resultado").value = primeiroItem;
});