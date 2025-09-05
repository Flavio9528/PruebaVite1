import { useState } from "react";
import ListaPersona from "./Components/ListaPersona/ListaPersona.jsx";

function App() {
  // Estado inicial con algunos alumnos
  const [listaPersonas, setListaPersonas] = useState([
    { id: 1, name: "María López", age: 22, description: "Estudiante de Desarrollo Web" },
    { id: 2, name: "Carlos Pérez", age: 25, description: "Apasionado por la programación y el diseño" },
    { id: 3, name: "Ana Torres", age: 20, description: "Interesada en la inteligencia artificial" },
    { id: 4, name: "Luis García", age: 23, description: "Fan del desarrollo Frontend con React" },
  ]);

  // Estados para el formulario
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [descripcion, setDescripcion] = useState("");

  // Función para agregar alumno
  const agregarAlumno = (e) => {
    e.preventDefault();

    const nuevoAlumno = {
      id: listaPersonas.length + 1,
      name: nombre,
      age: parseInt(edad),
      description: descripcion,
    };

    setListaPersonas([...listaPersonas, nuevoAlumno]);
    setNombre("");
    setEdad("");
    setDescripcion("");
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 gap-8">
      
      <form 
        onSubmit={agregarAlumno} 
        className="w-full max-w-3xl flex flex-col gap-3"
      >
        <h2 className="text-lg font-semibold text-gray-700">Agregar Alumno</h2>
        <input
          type="text"
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="border p-2 rounded-md"
          required
        />
        <input
          type="number"
          placeholder="Edad"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
          className="border p-2 rounded-md"
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className="border p-2 rounded-md"
          required
        />
        <button 
          type="submit" 
          className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-fit"
        >
          Agregar Alumno
        </button>
      </form>

      {/* Lista de alumnos */}
      <div className="w-full max-w-5xl">
        <ListaPersona Lista={listaPersonas} />
      </div>
    </div>
  );
}

export default App;