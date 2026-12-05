import { Link } from 'react-router-dom';
import './NotFoundPage.css'; // Создадим чуть ниже

export function NotFoundPage() {
  return (
    <div className="sub-view">
      <div className="sub-view-card about-card">
        {/* Креативная картинка/эмодзи */}
        <div className="not-found-emoji">🎒</div> 
        
        <h1 className="not-found-code">404</h1>
        <h2>This page skipped class</h2>
        <p className="not-found-text">
          We looked everywhere, but this page didn't show up for the lesson. 
          It might have gone on an unplanned break.
        </p>
        
        <Link to="/" className="cta-button" style={{ display: 'inline-block', marginTop: '24px' }}>
          Back to Class (Home)
        </Link>
      </div>
    </div>
  );
}