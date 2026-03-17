function buscar(){
    let query = document.getElementById("search").value;
    window.location.href = "https://www.google.com/search?q=" + query;
}

// Nueva función para el botón de Doodles
function suerte(){
    window.location.href = "https://doodles.google/";
}

document.getElementById("search").addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        buscar();
    }
});
