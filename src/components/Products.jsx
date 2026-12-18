
import {Link, Outlet} from 'react-router-dom';
import './Main.css'
function Products(){

  return(
    <>
    <div id='prodiv' >
          <ul id='products'>
      <li><Link to="pizza" className='productlist'>pizza</Link></li>
      <li><Link to="burger" className='productlist'>Burger</Link></li>
       <li><Link to="cake" className='productlist'>Cake</Link></li>
        <li><Link to="softdrinks" className='productlist'>SoftDrinks</Link></li>
       </ul>

      
    <Outlet/>

    </div>
   
  
    </>
  )
}
export default Products;