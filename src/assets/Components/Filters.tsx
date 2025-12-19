import { useEffect, useState } from "react";
import { getPaises, getCategorias, type Pais, type Categoria } from "../api/newsApi";

interface Props {
  onSearch: (s: string) => void;
  onPais: (id: number | undefined) => void;
  onCategoria: (id: number | undefined) => void;
}

export default function Filters({ onSearch, onPais, onCategoria }: Props) {
  const [paises, setPaises] = useState<Pais[]>([]);
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    getPaises().then(setPaises);
    getCategorias().then(setCategorias);
  }, []);

  return (
    <div className="filters">
      <input
        placeholder="Buscar noticia..."
        onChange={e => onSearch(e.target.value)}
      />

      <select 
        aria-label="Seleccionar país"
        onChange={e => onPais(e.target.value ? Number(e.target.value) : undefined)}
      >
        <option value="">Todos los países</option>
        {paises.map(p => (
          <option key={p.paisId} value={p.paisId}>
            {p.nombrePais}
          </option>
        ))}
      </select>

      <select 
        aria-label="Seleccionar categoría"
        onChange={e => onCategoria(e.target.value ? Number(e.target.value) : undefined)}
      >
        <option value="">Todas las categorías</option>
        {categorias.map(c => (
          <option key={c.categoriaId} value={c.categoriaId}>
            {c.nombreCategoria}
          </option>
        ))}
      </select>
    </div>
  );
}