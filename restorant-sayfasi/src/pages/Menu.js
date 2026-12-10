import React from 'react';
import { MenuList } from '../helpers/MenuList';
import MenuItem from '../Components/MenuItem';
import '../styles/Menu.css';

function Menu() {
  return (
    <div className="menu">
        <div className="menuTitle"> Karmaşık Lezzetlerimiz </div> {/* Card Efekti İçin Kullanılan Alan */}
            <div className="menuList"> 
             {MenuList.map ((menuItem, key) => {
                return ( 
                <MenuItem key={key} 
                image={menuItem.image} 
                name={menuItem.name} 
                Toplam={menuItem.Toplam}/>
             );
             })} 
        </div>
    </div>
  );
}

export default Menu;