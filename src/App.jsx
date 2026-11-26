import { useState } from "react"
import Header from "./components/Header"
import './App.css'
import Banner from "./components/Banner"
import banner2 from "./assets/watch.jpg"
import productData from "./Data/ProductData"
import ProductCard from "./components/ProductCard"


const App = () => {
  const[cartCount,setcartCount]=useState(0);
 
  return (
    <div className='container'>
      <Header cart={cartCount} className="navbar"/>
      <Banner image2={banner2}/>
      <div className="ProductCard">
      {
        productData.map((card)=>(
          <ProductCard key={card.id} card={card} setcartCount={setcartCount} cart={cartCount} />
        ))
      }
      </div>
    </div>
  )
}

export default App