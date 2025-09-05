
function mostrarLaEdadDelUsr()
{
    const nombre = document.getElementById("nombre").value
    const fechaDeNacimiento = document.getElementById("fechaDeNacimiento").value
   
    const fecha = new Date(fechaDeNacimiento);
    const edad = calcularEdad(fecha)

    const mensaje =  `Hola ${nombre}, tienes ${edad} años!`

    console.log(mensaje);
    mostrarResultado(mensaje);

}

function mostrarResultado(mensaje) {
    const div = document.getElementById("resultado");
    div.innerHTML  = mensaje;
}
  

const frutas = ["Manzana", "Cerezas", "Sandia", "Melon", "Frutillas", "Kiwi", "Naranja", "Pomelo", "Uvas", "Papaya"];
for (const fruta of frutas) {
    console.log(fruta);
}

function buscarFruta() {
    const fruta = document.getElementById("Fruta");
    const frutaUsuario = fruta.value.toLowerCase();
    const resultado = document.getElementById("Resultado");

  
    const frutasMinusculas = frutas.map(fruta => fruta.toLowerCase());
  
    if (frutasMinusculas.includes(frutaUsuario)) 
    {
      resultado.innerHTML = `Sí, tenemos ${frutaUsuario}!`;
    } 
    else 
    {
      resultado.innerHTML = `No, no tenemos ${frutaUsuario}!`;
    }
}

