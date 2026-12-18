import {Link, useNavigate} from  'react-router-dom';
import './Navbar.css';

function Navbar({cart}){

  const navigate = useNavigate();
  const itemCount = cart.reduce((total, item) => total + (item.quantity || 1), 0);

  function inSearch(){
    let t = document.getElementById("inputtext").value;
    navigate(`/products?search=${t}`)
  }

  return(
    <nav id="navbar">
      <Link to="/home" className="brand" aria-label="Crumb & Co. home">
        <span className="brand-mark">C</span>
        <span>Crumb &amp; Co.</span>
      </Link>
      <ul className="nav-links">
        <li><Link to="/home" className="list">Home</Link></li>
        <li><Link to="/about" className="list">About</Link></li>
        <li><Link to="/contact" className="list">Contact</Link></li>
        <li><Link to="/products" className="list">Products</Link></li>
        <li><input id='inputtext' placeholder='Enter the text' style={{color:"white"}} type='text'></input></li>
        <li><button onClick={inSearch} >Search</button></li>
        <li>
          <Link
            to="/cart"
            className="list cart-link"
            aria-label={`Cart, ${itemCount} ${itemCount === 1 ? 'item' : 'items'}`}
          >
            <svg className="cart-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6" />
              <circle cx="10" cy="21" r="1" />
              <circle cx="18" cy="21" r="1" />
            </svg>
            <span className="navbar-cart-count">{itemCount}</span>
          </Link>
        </li>
      </ul>
    </nav>
  )
}
export default Navbar;