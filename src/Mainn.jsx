import React from 'react'
import './Main.scss'

function Mainn() {
  return (
    <>
      <nav className="navbar">
        <h1>PORTFOLIO WEBSITE</h1>

        <div className='box'>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <div className="image-container">
        <img
          src="https://png.pngtree.com/png-clipart/20230916/original/pngtree-boy-working-on-computer-clipart-vector-png-image_12246859.png"
          alt="Developer"
          className="hero-image"
        />
      </div>
    </>
  )
}

export default Mainn