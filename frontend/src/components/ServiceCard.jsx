// One card design, reused for every service.
function ServiceCard({ name, description }) {
  return (
    <li className="service-card">
      <h2>{name}</h2>
      <p>{description}</p>
    </li>
  )
}

export default ServiceCard
