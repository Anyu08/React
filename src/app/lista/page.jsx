'use client';

import { useState } from 'react';


export default function Page() {
const [tareas, setTareas] = useState(["estudiar React", "Hacer ejercicio", "leer un libro"]);

return (
    <div style={{textAlign: 'center', marginTop: '30px'}}>
        <h1>Lista de tareas</h1>
        <ul style={{ listStyle: 'none', padding: 0 }}>
        {tareas.map((tarea, index) => (
            <li
              key={index}
              style={{
                margin: '10px',
                padding: '10px',
                backgroundColor: 'lightgray',
                border: '1px solid gray',
                borderRadius: '8px'
              }}
            >
              {tarea}
            </li>
        ))}
        </ul>




    </div>



);

}