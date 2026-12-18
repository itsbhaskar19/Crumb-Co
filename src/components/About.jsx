import makingImg from '../assets/making.jpg'
import './Main.css'

function About() {
  return (
    <>
      <section className="page about-page">
        <h1 className="page-title">Our story</h1>

        <div className="about-grid">
          <img
            className="about-img"
            src={makingImg}
            alt="A baker preparing fresh dough"
          />

          <div className="about-text">
            <p className="lead">
              Crumb &amp; Co. started in a home kitchen with one oven and a jar of sourdough starter.
            </p>
            <p>
              Today we bake in a small shop with the same approach: few
              ingredients, long fermentation, and nothing made far ahead.
            </p>
            <p>
              We work with local mills and dairies, and what doesn’t sell goes
              to a nearby shelter in the evening.
            </p>
          </div>
        </div>
      </section>

      <section className="page">
        <h2>What we care about</h2>
        <div className="values">
          <div>
            <h3>Ingredients</h3>
            <p>Local flour, real butter, no shortcuts.</p>
          </div>
          <div>
            <h3>Time</h3>
            <p>Dough rests overnight so the flavour develops.</p>
          </div>
          <div>
            <h3>Community</h3>
            <p>Unsold bakes are shared at the end of the day.</p>
          </div>
        </div>
      </section>

      <section className="cta">
        <h2>Come and taste it</h2>
        <a className="btn btn-light" href="/contact">Find us</a>
      </section>
    </>
  )
}

export default About