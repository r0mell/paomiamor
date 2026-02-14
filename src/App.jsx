import './App.css'
import ryp from './assets/ryp.jpg'

function App() {
  const hearts = Array.from({ length: 14 })
  const photos = [
    { title: 'Nuestra foto favorita', note: 'ryp.jpg', src: ryp },
    { title: 'Tu sonrisa', note: 'Reemplaza con 02.jpg' },
    { title: 'Un recuerdo bonito', note: 'Reemplaza con 03.jpg' },
    { title: 'Un día especial', note: 'Reemplaza con 04.jpg' },
  ]

  return (
    <div className="page">
      <div className="hearts">
        {hearts.map((_, index) => (
          <span key={index} className={`heart heart-${index + 1}`} />
        ))}
      </div>

      <header className="hero">
        <p className="tagline">Para mi niña hermosa</p>
        <h1 className="title">¿Quieres ser mi valentina?</h1>
        <p className="subtitle">Tengo algo para ti</p>

        <div className="message-card">
          <p className="message-strong">Eres lo mejor que tengo, mi amor.</p>
          <p className="message-soft">Gracias por ser mi Valentín.</p>
        </div>

        <a className="cta" href="/sorpresa.html">
          Ver sorpresa
        </a>

        <div className="scroll-hint">Desliza para ver más</div>
      </header>

      <section id="sorpresa" className="section">
        <div className="section-header">
          <h2>Momentos que guardo contigo</h2>
          <p>
            Aquí van nuestras fotos. Puedes reemplazar estos ejemplos por tus
            imágenes favoritas.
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
          <h2>Un pequeño detalle</h2>
        </div>
        <p>
          Cada día contigo se siente como un regalo. Me haces sonreír, me das
          calma y me recuerdas lo bonito que es amar. Este espacio es solo para
          ti, porque eres mi inspiración y mi alegría.
        </p>
        <p className="signature">Con todo mi amor,</p>
      </section>
    </div>
  )
}

export default App
