import React from 'react';
import arkaplanPizza from "../assests/arkaplanPizza.jpg";
import '../styles/About.css';

function About() {
  return (
    <div className="about"> 
        <div className="aboutTop" style={{ backgroundImage:`url(${arkaplanPizza})` }}> </div>
        <div className="aboutBottom">
            <h1> Hakkımızda </h1>
            <p>
               1998 yılında başlayan yolculuğumuz yeni lezzetler ve birçok seçenekle damağınızda unutulmaz tatlar bırakmaya devam ediyor.
            </p>
        </div>
    </div>
  )
}

export default About;