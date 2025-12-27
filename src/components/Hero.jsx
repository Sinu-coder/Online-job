import React from 'react'
import "../assets/css/Hero.css"
function Hero() {
  return (
    <section class="hero">
    <h1>Find Your Dream Government Job</h1>
    <p>Search from 10,000+ Latest Jobs, Admit Cards &amp; Results</p>

    <div class="search-area">
        <input type="text" class="search-input" placeholder="Search jobs, exams, or companies..."/>
        <button class="search-btn">Search</button>
    </div>
</section>
  )
}

export default Hero
