import img from '../assets/bakery.jpg'
import { Link } from 'react-router-dom'
import './Main.css'

function Home() {
  return (
    <main className="home">
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-text">
          <p className="eyebrow">Neighborhood bakery · Est. 2018</p>
          <h1 className="hero-title" id="hero-heading">
            Bread, before
            <span>sunrise.</span>
          </h1>
          <p className="lead">
            Slow-fermented loaves, flaky pastries, and beautiful cakes,
            baked fresh every morning.
          </p>

          <div className="hero-actions">
            <Link className="btn" to="/product">Explore our menu</Link>
            <Link className="text-link" to="/about">Meet the bakers <span aria-hidden="true">→</span></Link>
          </div>

          <dl className="hero-details">
            <div>
              <dt>Fresh daily</dt>
              <dd>7:00 am – 2:00 pm</dd>
            </div>
            <div>
              <dt>Find us</dt>
              <dd>56 Market Street</dd>
            </div>
          </dl>
        </div>

        <figure className="hero-visual">
          <img
            className="hero-img"
            src={img}
            alt="A bakery sign above fresh bread and pastries"
          />
          <figcaption>
            <span>Today&apos;s bake</span>
            <strong>Sourdough · Croissant · Rye</strong>
          </figcaption>
        </figure>
      </section>
    </main>
  )
}

export default Home