import React from 'react';
import './Header.css'


export default function Header(){
return (
<header className="header fade-in">
<div className="left">
<div className="logo">
<img src="/planetspark-logo.webp" alt="PlanetSpark logo" />
<div>
</div>
</div>
</div>


<nav className="nav">
<a href="#">Home</a>
<a href="#programs">Programs</a>
<a href="#testimonials">Testimonials</a>
<a href="#contact">Contact</a>
</nav>


<div>
<button className="join-btn">Join Now</button>
</div>
</header>
);
}