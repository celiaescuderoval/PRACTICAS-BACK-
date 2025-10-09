//Ejercicio 1

function factorialRecursivo(n: number): number {
  if (n < 0) {
    throw new Error("El número debe ser entero y no negativo");
  }

  if (n === 0 || n === 1) {
    return 1;
  }

  return n * factorialRecursivo(n - 1);
}
 
const numero = 5;
const resultadoFactorial = factorialRecursivo(numero);
console.log(`El factorial de ${numero} es: ${resultadoFactorial}`); // Debería imprimir 120




//Ejercicio 2
interface Pelicula {
  id: number;
  title: string;
  genre_ids: number[]; // Array de IDs de géneros
}
 
function agruparPeliculasPorGenero(peliculas: Pelicula[]): {[key: number]: string[]} {
    const resultado: { [key: number]: string[] } = {};

    peliculas.forEach((pelicula) => {
        pelicula.genre_ids.forEach((generoId) => {
            if (resultado[generoId] === undefined) {
                resultado[generoId] = [];
            }

            let lista = resultado[generoId];
            lista.push(pelicula.title);
        });
    });

  return resultado;
}
 
// Ejemplo de uso (puedes crear un array de películas de prueba):
const peliculasDePrueba = [
    { id: 1, title: "Película A", genre_ids: [28, 35] },
    { id: 2, title: "Película B", genre_ids: [10749] },
    { id: 3, title: "Película C", genre_ids: [28] }
];
 
const peliculasAgrupadas = agruparPeliculasPorGenero(peliculasDePrueba);
console.log(peliculasAgrupadas); // Debería imprimir un objeto con los géneros como claves y arrays de títulos como valores




//Ejercicio 3

async function obtenerTitulosDePosts(): Promise<string[]> {
  try {
    const respuesta = await fetch("https://jsonplaceholder.typicode.com/posts");
    const datos = await respuesta.json();

    let titulos: string[] = [];

    for (let i = 0; i < datos.length; i++) {
      titulos.push(datos[i].title);
    }

    return titulos;

  } catch (err) {
    console.log("Error al obtener los títulos:", err);
    return [];
  }
}
 
// Ejemplo de uso:
obtenerTitulosDePosts()
  .then(titulos => {
    console.log(`Títulos de los posts: ${titulos}`);
  })
  .catch(error => {
    console.error(`Error al obtener los títulos: ${error}`);
  });
 
// Ejemplo con async/await (opcional, para practicar):
async function ejecutarObtenerTitulos() {
  try {
    const titulos = await obtenerTitulosDePosts();
    console.log(`Títulos de los posts (con async/await): ${titulos}`);
  } catch (error) {
    console.error(`Error al obtener los títulos (con async/await): ${error}`);
  }
}
 
ejecutarObtenerTitulos();
