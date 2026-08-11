import { useState } from 'react';
import { logos } from './logos';
import styles from './CarouselLogos.module.css';

export default function CarouselLogos() {
  const [hoveredLogo, setHoveredLogo] = useState(null);

  return (
    <div className={styles.slider}>
      <div
        className={styles.slideTrack}
        style={{
          animationPlayState: hoveredLogo ? 'paused' : 'running',
        }}
      >
        {/* Renderizamos las imágenes dos veces para el efecto continuo */}
        {logos.concat(logos).map((logo, index) => (
          <div
            key={index}
            className={styles.slide}
            onMouseEnter={() => setHoveredLogo(logo.name)}
            onMouseLeave={() => setHoveredLogo(null)}
          >
            <img src={logo.src} alt={logo.alt} />
            {hoveredLogo === logo.name && (
              <span className={styles.logoName}>{logo.name}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}