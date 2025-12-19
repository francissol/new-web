import type { News } from "../types/news";

const API_URL = "/Api";

export interface Pais {
  paisId: number;
  nombrePais: string;
}

export interface Categoria {
  categoriaId: number;
  nombreCategoria: string;
}

export async function getPaises(): Promise<Pais[]> {
  const response = await fetch(`${API_URL}/pais`);
  const json = await response.json();
  return json.data ?? json;
}

export async function getCategorias(): Promise<Categoria[]> {
  const response = await fetch(`${API_URL}/category`);
  const json = await response.json();
  return json.data ?? json;
}

export async function getNews(
  search?: string,
  paisId?: number,
  categoriaId?: number
): Promise<News[]> {
  const params = new URLSearchParams();
  
  if (search && search.trim()) params.append("search", search);

  const url = `${API_URL}/news${params.toString() ? '?' + params.toString() : ''}`;
  
  const response = await fetch(url);
  const json = await response.json();
  
  let noticias = json.data ?? json;
if (search && search.trim()) {
    const searchLower = search.toLowerCase();
    noticias = noticias.filter((n: any) => 
      n.titulo?.toLowerCase().includes(searchLower) ||
      n.resumen?.toLowerCase().includes(searchLower) ||
      n.contenido?.toLowerCase().includes(searchLower)
    );
  }

  
  if (paisId) {
    noticias = noticias.filter((n: any) => n.paisId === paisId);
  }

  if (categoriaId) {
    noticias = noticias.filter((n: any) => n.categoriaId === categoriaId);
  }

  return noticias;
}

export async function getNewsById(id: number): Promise<News> {
  const response = await fetch(`${API_URL}/news/${id}`);
  return await response.json();
}