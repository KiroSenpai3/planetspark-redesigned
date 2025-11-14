import React from 'react';
import './Testimonials.css'


const testimonials = [
{img:'/homepage_slider2.webp', name:'Ritu — Parent', text:'My daughter loves the classes — her confidence has soared.'},
{img:'/homepage_slider1.webp', name:'Aman — Teacher', text:'Engaging curriculum and great live interaction.'},
{img:'/homepage_slider3.webp', name:'Sana — Student', text:'Fun classes, and I enjoy every session!'}
];


export default function Testimonials(){
return (
<section id="testimonials" className="testimonials">
<h2 className="center">What Parents & Students Say</h2>
<div className="test-grid">
{testimonials.map((t,i)=> (
<div key={i} className="card fade-in" style={{animationDelay:`${i*120}ms`}}>
<img src={t.img} alt={t.name} />
<div className="txt">
<h4>{t.name}</h4>
<p>{t.text}</p>
</div>
</div>
))}
</div>
</section>
);
}