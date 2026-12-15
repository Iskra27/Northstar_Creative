import { Link } from 'react-router-dom'

// One card design, reused for every service.
// Give it linkTo to make the whole card a link, as on the homepage.
function ServiceCard({ name, description, linkTo }) {
  return (
    <li className="service-card">
      <h2>{linkTo ? <Link to={linkTo}>{name}</Link> : name}</h2>
      <p>{description}</p>
    </li>
  )
}

export default ServiceCard
