import React from 'react';
import './Programs.css'

const items = [
{title:'Public Speaking', desc:'Confidence on stage and everyday communication.'},
{title:'Creative Writing', desc:'Ideas, structure and storytelling.'},
{title:'Critical Thinking', desc:'Logical reasoning & problem solving.'},
{title:'Debate & Reasoning', desc:'Build arguments and persuasive skills.'}
];


export default function Programs(){
return (
<section id="programs" className="section">
<h2>What Your Child Will Learn</h2>
<div className="programs-grid">
<div className="icons fade-in">
<img src="/homepage_slider_icons.webp" alt="program icons" />
</div>
<div className="programs-list">
{items.map((it,i)=> (
<div key={i} className="p-item fade-in" style={{animationDelay:`${i*80}ms`}}>
<div className="dot"></div>
<div>
<h4>{it.title}</h4>
<p>{it.desc}</p>
</div>
</div>
))}
</div>
</div>
</section>
);
}