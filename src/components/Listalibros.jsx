import data from '../data/libros.json';
import '../App.css';
import { useState } from 'react';

function ListaLibros() {
  const categorias = data.libros.categorias;
  const [filtro, setFiltro] = useState('Todos');

  // Temas disponibles
  const temasDisponibles = ['Todos', ...categorias.map(cat => cat.nombre)];

  // Filtrar y aplanar
  const librosFiltrados = categorias
    .filter(cat => filtro === 'Todos' || cat.nombre === filtro)
    .flatMap(cat =>
      cat.libros.map(libro => ({
        ...libro,
        tema: cat.nombre
      }))
    );

  console.log("librosFiltrados", librosFiltrados);

  return (
    <div>
      <h2>Biblioteca Interactiva</h2>
      <label htmlFor='filtro-tema'>Filtrar por tema:</label>
      <select
        id="filtro-tema"
        value={filtro}
        onChange={e => setFiltro(e.target.value)}
      >
        {temasDisponibles.map((tema, i) => (
          <option key={i} value={tema}>
            {tema}
          </option>
        ))}
      </select>

      <div className="lista-libros">
        {librosFiltrados.map((libro, index) => (
          <div key={index} className="card-libro">
            <h3>{libro.titulo}</h3>
            <p><strong>Autor:</strong> {libro.autor}</p>
            <p><strong>Editorial:</strong> {libro.editorial}</p>
            <p><strong>Edición:</strong> {libro.edicion}</p>
            <p><strong>Nivel:</strong> {libro.nivel}</p>
            <p><strong>Tema:</strong> {libro.tema}</p>
            <p><strong>¿Por qué leerlo?</strong> {libro.porQue}</p>
            <a
              href={libro.linkCompra}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver recurso
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListaLibros;
