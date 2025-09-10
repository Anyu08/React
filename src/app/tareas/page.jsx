'use client';

import { useState } from 'react';

export default function Tareas() {
    const [tareas, setTareas] = useState([
        { id: 1, texto: "Estudiar React", completada: false },
        { id: 2, texto: "Hacer ejercicio", completada: false },
        { id: 3, texto: "Leer un libro", completada: false }
    ]);
    const [nuevaTarea, setNuevaTarea] = useState('');

    const agregarTarea = () => {
        if (nuevaTarea.trim() !== '') {
            setTareas([...tareas, {
                id: Date.now(),
                texto: nuevaTarea,
                completada: false
            }]);
            setNuevaTarea('');
        }
    };

    const toggleTarea = (id) => {
        setTareas(tareas.map(tarea => 
            tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
        ));
    };

    const eliminarTarea = (id) => {
        setTareas(tareas.filter(tarea => tarea.id !== id));
    };

    return (
        <div style={{ textAlign: 'center', marginTop: '30px', padding: '20px' }}>
            <h1>Lista de Tareas</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <input
                    type="text"
                    value={nuevaTarea}
                    onChange={(e) => setNuevaTarea(e.target.value)}
                    placeholder="Nueva tarea..."
                    style={{
                        padding: '8px',
                        marginRight: '10px',
                        borderRadius: '4px',
                        border: '1px solid #ccc',
                        width: '300px'
                    }}
                    onKeyPress={(e) => e.key === 'Enter' && agregarTarea()}
                />
                <button
                    onClick={agregarTarea}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Agregar
                </button>
            </div>

            <div style={{ maxWidth: '600px', margin: '0 auto' }}>
                {tareas.length === 0 ? (
                    <p>No tiene tareas pendientes</p>
                ) : (
                    tareas.map(tarea => (
                        <div
                            key={tarea.id}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'space-between',
                                padding: '10px',
                                margin: '5px 0',
                                backgroundColor: tarea.completada ? '#d4edda' : '#f8f9fa',
                                border: '1px solid #dee2e6',
                                borderRadius: '4px'
                            }}
                        >
                            <span
                                style={{
                                    textDecoration: tarea.completada ? 'line-through' : 'none',
                                    color: tarea.completada ? '#6c757d' : '#000',
                                    cursor: 'pointer',
                                    flex: 1,
                                    textAlign: 'left'
                                }}
                                onClick={() => toggleTarea(tarea.id)}
                            >
                                {tarea.texto}
                            </span>
                            <button
                                onClick={() => eliminarTarea(tarea.id)}
                                style={{
                                    backgroundColor: '#dc3545',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '4px',
                                    padding: '5px 10px',
                                    cursor: 'pointer',
                                    marginLeft: '10px'
                                }}
                            >
                                Eliminar
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
