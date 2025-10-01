'use client'

const Home = () => {
  return (
    <div className="page">
      <h1 className="page-title">Welcome to CareWell Hospital</h1>
      <p className="page-text">
        CareWell Hospital is committed to providing quality medical care with
        compassion, modern facilities, and expert doctors available 24/7.
      </p>
      <img
        src="/hospital-hero.jpg"
        alt="CareWell Hospital Hero"
        className="page-image"
      />
    </div>
  )
}

export default Home
