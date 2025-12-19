import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getNewsById } from "../api/newsApi";
import type { News } from "../types/news";
import "./NewsDetail.css";

export default function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [news, setNews] = useState<News>();

  useEffect(() => {
    if (id) getNewsById(Number(id)).then(setNews);
  }, [id]);

  if (!news) return <p className="loading">Cargando...</p>;

  return (
    <article className="news-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Volver
      </button>

      <h1 className="news-detail-title">{news.titulo}</h1>

      <div className="news-detail-meta">
        <span>{news.pai || "Sin país"}</span>
        <span>•</span>
        <span>{news.categorium || "Sin categoría"}</span>
      </div>

      <img 
          src={`http://localhost:5067/api/news/GetImagenNoticia/${news.noticiaId}`}
          alt={news.titulo}
       
        className="news-detail-image"
      />

      <p className="news-detail-content">{news.contenido}</p>
    </article>
  );
}

