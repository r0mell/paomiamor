import './App.css'
import ryp from './assets/ryp.jpg'
import ryp1 from './assets/ryp1.jpeg'
import ryp2 from './assets/ryp2.jpeg'
import ryp3 from './assets/ryp3.jpeg'

function App() {
  const hearts = Array.from({ length: 14 })
  const photos = [
    { title: 'Nuestra foto favorita', note: 'Siempre vuelvo a esta', src: ryp },
    { title: 'Tu sonrisa', note: 'La luz que me guÃ­a', src: ryp1 },
    { title: 'Un recuerdo bonito', note: 'El abrazo que me calma', src: ryp2 },
    { title: 'Un dÃ­a especial', note: 'Nuestro pequeÃ±o infinito', src: ryp3 },
  ]

  return (
    <div className="page">
      <div className="hearts">
        {hearts.map((_, index) => (
          <span key={index} className={`heart heart-${index + 1}`} />
        ))}
      </div>

      <header className="hero">
        <p className="tagline">Para mi niÃ±a hermosa</p>
        <h1 className="title">Â¿Quieres ser mi valentina?</h1>
        <p className="subtitle">Tengo algo para ti</p>

        <div className="message-card">
          <p className="message-strong">Eres lo mejor que tengo, mi amor.</p>
          <p className="message-soft">Gracias por ser mi ValentÃ­n.</p>
        </div>

        <a className="cta" href="/sorpresa.html">
          Ver sorpresa
        </a>

        <div className="scroll-hint">Desliza para ver mÃ¡s</div>
      </header>

      <section id="sorpresa" className="section">
        <div className="section-header">
          <h2>Momentos que guardo contigo</h2>
          <p>
            AquÃ­ van nuestras fotos. Puedes reemplazar estos ejemplos por tus
            imÃ¡genes favoritas.
          </p>
        </div>

        <div className="gallery">
          {photos.map((photo) => (
            <article key={photo.title} className="photo-card">
              {photo.src ? (
                <img className="photo-image" src={photo.src} alt={photo.title} />
              ) : (
                <div className="photo-placeholder" aria-hidden="true" />
              )}
              <h3>{photo.title}</h3>
              <span className="photo-note">{photo.note}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="section letter">
        <div className="section-header">
          <h2>Un pequeÃ±o detalle</h2>
        </div>
        <p>
          Cada dÃ­a contigo se siente como un regalo. Me haces sonreÃ­r, me das
          calma y me recuerdas lo bonito que es amar. Este espacio es solo para
          ti, porque eres mi inspiraciÃ³n y mi alegrÃ­a.
        </p>
        <p className="signature">Con todo mi amor,</p>
      </section>
    </div>
  )
}

export default App
