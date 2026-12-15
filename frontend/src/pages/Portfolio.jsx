import { useState } from 'react'
import { projects } from '../data/projects.js'
import { services } from '../data/services.js'

const filters = [{ id: 'all', name: 'All' }, ...services]

function Portfolio() {
  const [selectedFilter, setSelectedFilter] = useState('all')

  const visibleProjects = projects.filter(
    (project) => selectedFilter === 'all' || project.service === selectedFilter,
  )

  return (
    <main className="page">
      <h1>Portfolio</h1>
      <p>These are sample projects that show the kind of work we do.</p>

      <div className="filters" role="group" aria-label="Filter projects by service">
        {filters.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className="filter-button"
            aria-pressed={selectedFilter === filter.id}
            onClick={() => setSelectedFilter(filter.id)}
          >
            {filter.name}
          </button>
        ))}
      </div>

      <ul className="card-grid">
        {visibleProjects.map((project) => (
          <li key={project.id} className="card">
            <h2>{project.title}</h2>
            <p className="card-label">
              {services.find((service) => service.id === project.service).name}
            </p>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default Portfolio
