function calcularLitros(){
    // Agarramos el elemento input donde escribimos los KM
    var elementoKM = document.getElementById("textoKM");

    // Agarramos el elemento donde vamos a mostrar el resultado
    var resultado = document.getElementById("textoResultado");

    // Guardamos el texto que escribió el usuario
    var textoKM = elementoKM.value;

    // Convertimos el texto a número
    var cantKM = Number(textoKM);

    // Calculamos los litros necesarios
    var cantidadLts = Math.ceil(cantKM / 12.5);

    // Mostramos el resultado
    resultado.textContent = "Carga " + cantidadLts + " litros de gasolina";
}
