
function convertTemperature() {
   
    while (true) {
        celsius = prompt("Ingrese la temperatura en grados Celsius:");

        // verifica si el input es un number 
        if (!isNaN(parseFloat(celsius)) && isFinite(celsius) && celsius !== null && celsius.trim() !== '') {
            break; 
        } else {
            alert("Error: Por favor, ingrese un valor numérico válido.");
        }
    }

    // convierte un string 
    celsius = parseFloat(celsius);

    // Calcular Fahrenheit y Kelvin
    const fahrenheit = (celsius * 9 / 5) + 32;
    const kelvin = celsius + 273.15;

    // Mostrar los resultados en consola

    console.log(`Grados Kelvin: ${ kelvin }`);
    console.log(`Grados Fahrenheit: ${ fahrenheit }`);
}


convertTemperature();
