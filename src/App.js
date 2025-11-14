import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Programs from './components/Programs';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import './App.css';
import Navbar from './components/Navbar';


function App() {
return (
<div className="app-root">
<Navbar/>
<main>
<Hero />
<Programs />
<Testimonials />
</main>
<Footer />
</div>
);
}


export default App;