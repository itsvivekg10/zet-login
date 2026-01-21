import React from 'react';
import { useNavigate } from 'react-router-dom';

const Header = () => {
    let navigate = useNavigate()
    function navigateTo(){
navigate("/cart")
    }
    function navigateToHome(){
        navigate("/")
    }
    return (
        <div style={{width:"100%",height:"20px",backgroundColor:"black",color:"white",display:"flex"}}>
            {/* <h4 style={{color:"white"}}> shoping app</h4> */}
            <button onClick={navigateToHome}>ShoPing</button>
            <button onClick={navigateTo} style={{marginLeft:"70%"}}>CART</button>
        </div>
    );
}

export default Header;
