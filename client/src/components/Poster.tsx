import '../styles/poster.css';

interface PosterProps {
  title: string;
  posterUrl: string | null;
}

function Poster({ title, posterUrl }: PosterProps) {
  return posterUrl ? (
    <img className="poster" src={posterUrl} alt={`Póster de ${title}`} loading="lazy" />
  ) : (
    <div className="poster poster_empty">Sin póster</div>
  );
}

export default Poster;