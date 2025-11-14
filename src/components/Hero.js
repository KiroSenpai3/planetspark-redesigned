import React from "react";
import "./Hero.css";

const slides = [
    {
    image: "/homepage_slider2.webp",
    title: "Creating Confident Achievers",
    text: "AI-Powered Online Classes for Life Skills – from Communication and Critical Thinking to Creativity and Problem Solving.",
    bg: "#ffe2e2", // soft coral
  },
  {
    image: "/homepage_slider3.webp",
    title: "Supercharge Your Career",
    text: "Master Business Communication, Presentation, Personality, and Spoken English to Open New Opportunities.",
    bg: "#ffecd2", // pastel yellow
  },
  {
    image: "/homepage_slider1.webp",
    title: "Ignite Communication Mastery",
    text: "Visit the PlanetSpark Store, your one-stop destination for an extensive range of communication resources.",
    bg: "#e0f2ff", // soft blue
  },
  
];

const Hero = () => {
  return (
    <div className="hero-scroll-container">
      {slides.map((slide, index) => (
        <section
          key={index}
          className="hero-section"
          style={{ backgroundColor: slide.bg }}
        >
          <div className="hero-image">
            <img src={slide.image} alt={slide.title} />
          </div>
          <div className="hero-text">
            <h1>{slide.title}</h1>
            <p>{slide.text}</p>
            <button className="cta-btn">Book a Trial</button>
          </div>
        </section>
      ))}
    </div>
  );
};

export default Hero;
