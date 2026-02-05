


function enviarFormulario(){
    const nombreInput=document.getElementById("nombre").value

    if(nombreInput<=37){
    console.log("No tienes Temperatura")
    }
    else if(nombreInput>37 && nombreInput<=39 ){
    console.log("tienes Temparatuta leve")
    }
    else{
    console.log("Tienes DEMASIADA FIEBRE")
    }   
}
