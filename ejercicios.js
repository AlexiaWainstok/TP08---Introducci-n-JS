
function mostrarLaEdadDelUsr()
{
    const nombre = document.getElementById("nombre").value
    const fechaDeNacimiento = document.getElementById("fechaDeNacimiento").value
   
    const fecha = new Date(fechaDeNacimiento)
    const edad = calcularEdad(fecha)

    const mensaje =  `Hola ${nombre}, tienes ${edad} años!`

    console.log(mensaje)
    mostrarResultado(mensaje)

}

function mostrarResultado(mensaje) {
    const div = document.getElementById("Resultado1")
    div.innerHTML  = mensaje
}
  

const frutas = ["Manzana", "Cerezas", "Sandia", "Melon", "Frutillas", "Kiwi", "Naranja", "Pomelo", "Uvas", "Papaya"]
for (const fruta of frutas) {
    console.log(fruta)
}

function buscarFruta() {
    const fruta = document.getElementById("Fruta")
    const frutaUsuario = fruta.value.toLowerCase()
    const resultado = document.getElementById("Resultado2")

  
    const frutasMinusculas = frutas.map(fruta => fruta.toLowerCase())
  
    if (frutasMinusculas.includes(frutaUsuario)) 
    {
      resultado.innerHTML = `Sí, tenemos ${frutaUsuario}!`
    } 
    else 
    {
      resultado.innerHTML = `No, no tenemos ${frutaUsuario}!`
    }
}

function compararDatos() {
  const resultado = document.getElementById("Resultado3")

  let texto = ""
  texto += `10 == '10' => ${10 == '10'}`
  texto += `10 === '10' => ${10 === '10'}`
  texto += `Tipo de 10.6 => ${typeof 10.6}`
  texto += `true == 1 => ${true == 1}`

  resultado.innerHTML = texto
}

function mostrarCiudad() {
  const ciudad = {
      nombre: "Buenos Aires",
      fechaFundacion: "1536-02-02",
      poblacion: 3000000,
      extension: "203 km²"
  }

  let texto = ""
  for (let clave in ciudad) {
    console.log(`${clave}: ${ciudad[clave]}`)

    texto += `${clave}: ${ciudad[clave]}`
  }

  const resultado = document.getElementById("Resultado4")
  resultado.innerHTML = texto
}

function dobleElementos() {
  
  const texto = document.getElementById("numeros").value
  const numeros = texto.split(",").map(num => +num)

  const dobles = numeros.map(num => num * 2)

  document.getElementById("Resultado5").innerHTML =
    "Resultado: " + dobles.join(", ")
}

function trianguloAsteriscos(){
  const N = 5;
  for (let i = 1; i <= N; i++) {
    console.log("*".repeat(i));
  }

  for (let i = 1; i <= N; i++) {
    const nAsteriscos = 2 * i - 1
    const nGuiones = N - i;                 
    const fila = "-".repeat(nGuiones) + "*".repeat(nAsteriscos) + "-".repeat(nGuiones)
    console.log(fila);
  }

}

function mostrarNombresConA() {
  const listaNombres = prompt("Ingresa una lista de nombres separados por coma:")

  const nombres = listaNombres.split(',')

  const nombresConA = nombres.filter(nombre => nombre.charAt(0).toUpperCase() === 'A')

  document.getElementById("Resultado7").innerHTML = nombresConA
}

function reemplazarPalabras() {
  const texto = document.getElementById("texto").value
  const buscar = document.getElementById("palabraBuscada").value
  const reemplazo = document.getElementById("palabraReemplazo").value

  const resultado = texto.replaceAll(buscar, reemplazo)

  document.getElementById("Resultado8").innerHTML = resultado
}

function cortarTexto() {
  const texto = document.getElementById("Texto").value
  const numero = parseInt(document.getElementById("numero").value)

  const resultado = texto.slice(0, num)
  document.getElementById("Resultado9").innerHTML = resultado;
}

function separar() {
  const lista = document.getElementById("lista").value

  const elementos = lista.split(',')

  const resultado = elementos.join(' - ')

  document.getElementById("Resultado10").innerHTML = resultado;
}

function calculadoraDeRecaudacion(){
  
    const pedidos = document.getElementById("pedidos").value.split(",").filter(pedido => pedido.includes(":"))
    let total = 0;
    for(let i = 0; i < pedidos.length; i++)     
    {
        let pedido = pedidos[i].split(":")
        let monto = parseFloat(pedido[1])
        if (!isNaN(monto)) 
        {
            total += monto;
        }
    }
    document.getElementById("Resultado11").innerHTML = `Recaudación total: $${total}`;
  }



  
