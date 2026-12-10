import React from 'react'
import { Link } from 'react-router-dom';
import BannerImage from '../assests/arkaplanPizza.jpg';
import '../styles/Home.css';

function Home() {
  return (
    <div className="home">  
      <div className="headerContainer" style={{ backgroundImage:`url(${BannerImage})` }}> {/* Eğer sol taraftaki style kodlarını 
      style dahil son süslü paranteze kadar seçip kesip ve yukarıdaki div className="home" kısmının hemen yanına yapıştırırsan
      arkaplan resmi tüm sayfayı kaplayacak şekilde değişecektir. */}
        <h1> Karmaşık PİZZA </h1>
        <p> Çok Karışık ve Karma Karışık Lezzetler! </p>
        <Link to="/Menu" >
        <button> Sipariş Ver </button>
        </Link>
      </div> 
    </div>
  )
}

export default Home;