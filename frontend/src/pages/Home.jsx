import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/services.js'

function Home() {
  return (
    <main>
      <header className="hero">
        <h1>Branding, websites and social media for your business</h1>
        <p>
          We help you look professional, get found online and keep in touch with
          your customers.
        </p>
        <Link to="/estimate" className="button">
          Get an estimate
        </Link>
      </header>
      <section className="page" aria-label="Our services">
        <ul className="service-grid">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              name={service.name}
              description={service.description}
              linkTo="/services"
            />
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Home
