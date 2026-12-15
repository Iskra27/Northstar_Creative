import { Link } from 'react-router-dom'

function Estimate() {
  return (
    <main className="page">
      <h1>Get an estimate</h1>
      <p>Our estimator is coming in the next session.</p>
      <Link to="/">Back to home</Link>
    </main>
  )
}

export default Estimate
