const obtenerDatos = async () => {
    try {
        const respuesta = await fetch('https://jsonplaceholder.typicode.com/users');

        if (!respuesta.ok) {
            console.log('Error al obtener Los Datos');
            return;
        }

        const datos = await respuesta.json();
        const tabla = document.getElementById('tabla');

        tabla.innerHTML = `
            <tr>
                <th class="id-columna">ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Teléfono</th>
                <th>Sitio Web</th>
                <th>Company</th>
            </tr>
        `;

        datos.forEach((usuario) => {
            const fila = document.createElement('tr');

            const celda0 = document.createElement('td');
            celda0.textContent = usuario.id;
            celda0.classList.add('id-columna');

            const celda1 = document.createElement('td');
            celda1.textContent = usuario.name;

            const celda2 = document.createElement('td');
            celda2.textContent = usuario.email;

            const celda3 = document.createElement('td')
            celda3.textContent = usuario.phone;

            const  celda4 = document.createElement('td');
            celda4.textContent = usuario.website;

            const celda5 = document.createElement('td');
            celda5.textContent= usuario.company.name;


            fila.appendChild(celda0);
            fila.appendChild(celda1);
            fila.appendChild(celda2);
            fila.appendChild(celda3);
            fila.appendChild(celda4);       
            fila.appendChild(celda5);
            tabla.appendChild(fila);
        });
    } catch (e) {
        console.log('Hubo un error:', e);
    }
};

obtenerDatos();

