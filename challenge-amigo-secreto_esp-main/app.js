// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
  // Obtener el valor del campo de texto
  const amigoInput = document.getElementById('amigo');
  let amigo = amigoInput.value;

  // Validar si el campo de texto está vacío
  if (amigo === '') {
    alert('Por favor, ingrese un nombre válido.');
    return;
  }

  // Convertir el nombre a mayúsculas y agregarlo al array
  amigo = amigo.toUpperCase();
  amigos.push(amigo);

  // Obtener la lista visible en el HTML
  const listaAmigos = document.getElementById('listaAmigos');
  
  // Crear un nuevo elemento de lista y asignarle el nombre
  const nuevoAmigo = document.createElement('li');
  nuevoAmigo.textContent = amigo;
  
  // Agregar el nuevo elemento a la lista visible
  listaAmigos.appendChild(nuevoAmigo);
  
  // Limpiar el campo de texto
  amigoInput.value = '';
}

// Función para sortear un amigo secreto de la lista
function sortearAmigo() {
  // Obtener la lista visible de resultados
  const resultado = document.getElementById('resultado');
  
  // Validar que haya al menos 2 amigos en la lista para sortear
  if (amigos.length < 2) {
    alert('Necesitas al menos 2 amigos para realizar el sorteo.');
    resultado.textContent = ''; // Limpiar el resultado anterior
    return;
  }
  
  // Obtener un índice aleatorio del array
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  
  // Obtener el nombre del amigo secreto usando el índice aleatorio
  const amigoSecreto = amigos[indiceAleatorio];
  
  // Mostrar el resultado en pantalla
  resultado.textContent = `¡El amigo secreto es: ${amigoSecreto}!`;
}