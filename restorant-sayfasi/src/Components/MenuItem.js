import React from "react";

function MenuItem({  image, name, Toplam }) {
  return (
    <div className="menuItem">
        <div style={{backgroundImage: `url(${image})`}}> </div>
        <h1> {name} </h1>
        <p> ₺{Toplam} </p>
    </div>
  );
}

export default MenuItem;