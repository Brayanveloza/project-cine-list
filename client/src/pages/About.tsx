import '../styles/about.css';
import Avatar from '../components/Avatar';
import { AUTHOR } from '../config/constants';
import tmdbLogo from '../images/tmdb-logo.svg.webp';
import authorPhoto from '../images/fotoCara.jpeg';

function About() {
  return (
    <section className="page">
      <h1 className="page__title">Sobre el autor</h1>

      <article className="author">
        <Avatar className="author__avatar" src={authorPhoto} alt={`Foto de ${AUTHOR.name}`} />
        <h2 className="author__name">{AUTHOR.name}</h2>
        <p className="author__role">{AUTHOR.role}</p>
      </article>

      <article className="about__block">
        <h2 className="about__subtitle">Sobre mí</h2>
        <p className="about__text">{AUTHOR.bio}</p>
      </article>

      <article className="about__block">
        <h2 className="about__subtitle">Sobre el proyecto</h2>
        <p className="about__text">
          Cine List te permite explorar películas, series y series animadas, y guardar tu lista
          personal con estados, valoraciones y notas.
        </p>
        <ul className="about__list">
          <li>React y TypeScript</li>
          <li>Vite</li>
          <li>React Router</li>
          <li>API de TMDB</li>
        </ul>
      </article>

      <footer className="about__attribution">
        <img className="about__logo" src={tmdbLogo} alt="Logo de TMDB" />
        <p>This product uses the TMDB API but is not endorsed or certified by TMDB.</p>
      </footer>
    </section>
  );
}

export default About;