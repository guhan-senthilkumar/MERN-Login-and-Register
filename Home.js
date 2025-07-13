import{Link}from 'react-router-dom';
import React from "react";
import './home.css';
function Home()
{
    return (<div id='nav'><nav className="nav-bar">
       <Link className="nav-link"to="/login">Login</Link> 
       <Link className="nav-link"to="/register">Register</Link> 
    </nav></div>);
}export default Home;