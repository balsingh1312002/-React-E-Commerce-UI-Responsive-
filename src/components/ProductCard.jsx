import { useState } from "react";
const ProductCard = ({card,setcartCount,cart}) => {
   const[isAdded,setisAdded]=useState(false);
   function removed(){
        setcartCount(cart-1);
        setisAdded(false);
      }
      function added(){
        setcartCount(cart+1);
        setisAdded(true);
      }
  return (
    <div className="card">
    <div >
      <img src={card.image} className="cardImage"/>
      </div>
      <h2>{card.name}</h2>
      <h3>{card.price}</h3>
       {
        isAdded?<button className="btn" onClick={removed}>Remove from Cart</button>:<button className="btn" onClick={added}>Add To Cart</button>
      }
    </div>
  )
}

export default ProductCard