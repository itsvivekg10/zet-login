import React, { useEffect, useState } from 'react';

const CartPage = () => {
    const [cartList, setCartList]=useState([])
    const[TotalCost,setTotalCost]=useState(0)
    let [counter,setcounter]=useState(1)
useEffect(()=>{
      let data =   localStorage.getItem("list")
setCartList( JSON.parse(data))
},[counter])
function removeFromCart(id){
let res = cartList.filter((ele)=>{ return  ele.id!==id})
localStorage.setItem("list",JSON.stringify(res))
setcounter((prev)=>prev+1)
}
console.log(cartList)
    return (
            
        <div >
            <h1 style={{color:"black"}}>cart List</h1>
          <div>
              {cartList.map((ele,i)=>{return   <div key={ele.id}>{ele.title} <button>+</button><button>-</button><button onClick={()=>{removeFromCart(ele.id)}}>Remove</button></div>
              
            })}
            <h1>Total:{TotalCost}</h1>
          </div>
        </div>
    );
}

export default CartPage;
