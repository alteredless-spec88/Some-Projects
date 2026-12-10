import React from 'react';
import pizzaLogo from "../assests/pizzaLogo.jpg";
import "../styles/Contact.css";

function Contact() {
  return (
    <div className="contact">
        <div className="leftSide" style={{ backgroundImage:`url(${pizzaLogo})` }}> </div>
        <div className="rightSide">
            <h1> İletişim </h1>

            <form id="contact-form" method="POST">
                <label htmlFor="name">Adınız Soyadınız</label>
                <input name="Adınız" placeholder="Lütfen Adınızı ve Soyadınızı Yazın.." type="text" />
                <label htmlFor="email">E-Posta</label>
                <input name="email" placeholder="Lütfen E-Posta Adresinizi Yazın.." type="email" />
                <label htmlFor="Mesaj">Mesaj</label>
                <textarea rows="1" placeholder="Mesajınızı Buraya Yazabilirsiniz.." name="Mesaj" required></textarea>
                <button type="submit">Gönder</button>
            </form>
        </div>
    </div>
  )
}

export default Contact;