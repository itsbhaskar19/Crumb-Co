import { useParams, useSearchParams } from 'react-router-dom';
import { pizza, burger, cake, softDrinks } from './data.js';
function DisplayProducts({cart,setCart}){

  const[searchparams] = useSearchParams();
  const val = searchparams.get('search');



  const {categoryname} = useParams();
  let data = [];
 if(categoryname == "pizza"){
  data = pizza;
 }else if(categoryname == "burger"){
  data = burger;
 }else if(categoryname == "cake"){
  data = cake;
 }else if(categoryname == "softdrinks"){
  data = softDrinks;
 }else{
  data =[...pizza,...burger,...cake,...softDrinks]
 }
 if(val){
  data  =  data.filter((x)=>x.name.toLowerCase().includes(val.toLowerCase()));
 }

function cartitems(i){
 //based on id filter
 let obj = data.find((n)=>n.id === (Number)(i));
 //cart some check id
 let exist = cart.some((o)=>o.id == obj.id);
 if(exist){
  alert('Product already added');
 }else{
  alert("Product added successfully");
  setCart([...cart,{...obj,quantity:1}]);
 }
}





if(data.length ==0){
  return (
  <h1>Product is not found</h1>)
}
  return(
    <>
    <div id='productContainer'>
      {
       data.map((x)=>(
        <div key={x.id} style={{width:"250px",height:"250px",borderRadius:"20px",border:"2px solid",alignContent:"center"}}>
            <img style={{width:"150px",height:"150px"}} src={x.image} ></img>
            <p style={{margin:"0px"}}>{x.name}</p>
            <p style={{margin:"0px"}}>{x.cost}</p>
            <button onClick={()=>{cartitems(x.id)}}  style={{padding:"7px",backgroundColor:"red",border:"none",borderRadius:"10px",color:"white"}} >Add to Cart</button>
        </div>
       ))
      }
    </div>
    </>
  )
}
export default DisplayProducts;