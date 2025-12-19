import { Link } from "react-router-dom";
import type { News } from "../types/news";
import "./NewsCard.css"; // Asegúrate de crear este archivo

export default function NewsCard({ news }: { news: News }) {
  return (
    <div className="news-card">
      <div className="news-card-image">
        <img 
          src={`http://localhost:5067/api/news/GetImagenNoticia/${news.noticiaId}`}
          alt={news.titulo}
        />
      </div>
      
      <div className="news-card-body">
        <h3 className="news-card-title">{news.titulo}</h3>
        <p className="news-card-resumen">{news.resumen}</p>
        
        <div className="news-card-footer">
          <small className="news-meta">
            {news.pai || 'Sin país'} • {news.categorium || 'Sin categoría'}
          </small>
          <Link className="read-more-link" to={`/news/${news.noticiaId}`}>
            Leer más →
          </Link>
        </div>
      </div>
    </div>
  );
}