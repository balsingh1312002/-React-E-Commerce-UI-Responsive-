
const Header = ({cart}) => {
  return (
    <div className="cont-header">
        <nav className="header">
            <h2 className="brand">HandTik.com</h2>
            <p>HOME</p>
            <p>ABOUT</p>
            <div className="search-box">
                <i  id="search-btn" className="fa-brands fa-searchengin"></i>
                <input type="text" className="search" placeholder="Search"></input>
            </div>
        </nav>
        <p className="cart"><i class="fa-solid fa-cart-shopping"></i> Cart : {cart}</p>
    </div>
  )
}

export default Header