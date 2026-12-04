import '../styles/loader.css';
import { MESSAGES } from '../config/constants';

function Loader() {
  return (
    <div className="loader" role="status">
      <span className="loader__spinner" aria-hidden="true" />
      <p className="loader__text">{MESSAGES.LOADING}</p>
    </div>
  );
}

export default Loader;