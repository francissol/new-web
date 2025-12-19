import { useEffect, useState } from "react";
import { getNews } from "../api/newsApi";
import type { News } from "../types/news";
import NewsCard from "../Components/NewsCard";
import Filters from "../Components/Filters";
import "./Home.css";
import Logo from "../utils/Logo.png";

export default function Home() {
  const [news, setNews] = useState<News[]>([]);
  const [search, setSearch] = useState("");
  const [pais, setPais] = useState<number | undefined>();
  const [categoria, setCategoria] = useState<number | undefined>();

  useEffect(() => {
    getNews(search, pais, categoria).then(setNews);
  }, [search, pais, categoria]);

 return (
    <div className="home">
      {/* HEADER */}
      <header className="home-header">
        
         <img src={Logo} alt="Doram News Logo" className="header-logo" style={{width:"200px"}} />
         <span className="titulo">Noticias Boram</span>
         <span className="date">Miércoles, 17 de Diciembre</span>
      
      </header>

      {/* BARRA MORADA CON FILTROS REALES */}
      <nav className="home-nav">
        <Filters
          onSearch={setSearch}
          onPais={setPais}
          onCategoria={setCategoria}
        />
      </nav>

      {/* CONTENIDO PRINCIPAL EXTRAÍDO */}
      <main className="main-content">
        <section className="news-grid">
          {news.map(n => (
            <NewsCard key={n.noticiaId} news={n} />
          ))}
        </section>

        <aside className="sidebar">
          <div className="sidebar-content">
            <h2>Frase del Día</h2>
            <p>
              “A veces nos perdemos en el caos del día a día, olvidando detenernos
              a contemplar la belleza de los pequeños detalles…”
            </p>
            <span>- Anónimo</span>
          </div>
        </aside>
      </main>
    </div>
  );
}