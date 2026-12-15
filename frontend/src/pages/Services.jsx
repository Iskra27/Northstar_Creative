import ServiceCard from '../components/ServiceCard.jsx'
import { services } from '../data/services.js'

function Services() {
  return (
    <main className="services">
      <h1>Services</h1>
      <ul className="service-grid">
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            name={service.name}
            description={service.description}
          />
        ))}
      </ul>
    </main>
  )
}

export default Services
