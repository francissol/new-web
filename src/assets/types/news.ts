export interface News {
  noticiaId: number;
  titulo: string;
  resumen: string;
  contenido: string;
  imagen: string;
  paisId: number;
  categoriaId: number;
  pai?: string;  // Opcional, viene de la API
  categorium?: string;  // Opcional, viene de la API
  fechaPublicacion: string;
}