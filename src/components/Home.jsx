import React from 'react';
import Catalogue from '../features/courses/Catalogue.jsx';
export default function Home({courses}){
 return <main className="academy-home">
  <section className="academy-hero">
   <div className="hero-image"><img src="/images/workshop.webp" alt="Electronics technician inspecting a circuit board at a workbench"/></div>
   <div className="container academy-hero-inner"><div className="hero-message">
    <div className="hero-category"><span/> Practical electronics academy</div>
    <h1>Learn the circuit.<br/>Master the repair.</h1>
    <h2>হাতে-কলমে ইলেকট্রনিক্স রিপেয়ারিং শিখুন</h2>
    <p>Build real diagnostic skills with Pabon Maker. Follow structured courses, join live repair sessions, and practice with an interactive circuit lab.</p>
    <div className="hero-actions"><a className="button" href="#/courses">Explore courses</a><a className="button ghost" href="#/live">Live workshops</a></div>
    <div className="hero-audience">Designed for beginners and working technicians.</div>
   </div></div>
   <div className="hero-image-caption">Practical circuit diagnostics <span>•</span> illustrative workshop</div>
  </section>
  <div className="container academy-courses"><Catalogue courses={courses} compact/></div>
  <section className="container learning-method">
    <div className="method-image"><img loading="lazy" src="/images/lab.webp" alt="Soldering equipment and electronic components on a workbench"/></div>
    <div className="method-content"><h2>Training built around real faults.</h2><p>Move from component identification and circuit theory to practical troubleshooting, at your own pace.</p>
    <div className="method-list"><a href="#/courses"><strong>Structured courses</strong><span>Build a foundation and follow individual topics.</span></a><a href="#/live"><strong>Live demonstrations</strong><span>Follow the instructor's upcoming repair workshops.</span></a><a href="#/board"><strong>Interactive circuit lab</strong><span>Place components and draw your own circuit sketches.</span></a></div>
    <a className="button" href="#/board">Open circuit lab</a></div>
  </section>
 </main>
}
