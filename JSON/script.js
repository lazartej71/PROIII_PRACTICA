/*const obtenerDatos = () => {
    fetch('Alumnos.json')
    .then(res => res.json())
    .then(data => {
        console.log(data);
        mostrarDatos(data);
    })
    .catch(error => console.error('Error:', error));
} 

const mostrarDatos = (alumnos) => {
    const contenedor = document.getElementById('contenedor');
    contenedor.innerHTML = '';
    
    alumnos.forEach(alumno => {
        const div = document.createElement('div');
        div.style.border = '1px solid #ccc';
        div.style.padding = '10px';
        div.style.margin = '10px 0';
        div.innerHTML = `
            <p><strong>Nombre:</strong> ${alumno.nombre} ${alumno.apellido}</p>
            <p><strong>Edad:</strong> ${alumno.edad}</p>
            <p><strong>Hobbies:</strong> ${alumno.hobbies.join(', ')}</p>
        `;
        contenedor.appendChild(div);
    });
}

obtenerDatos();
*/
let mensaje1= "Hola mundo"


const obtenerDatos = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await response.json();
        console.log(data);
   
    } catch (error) {
        console.log('Error:', error.message);
    }

    
}
obtenerDatos();
console.log(mensaje1)