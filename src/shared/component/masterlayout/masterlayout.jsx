import React from "react";
import SideBar from "../sidebar/sidebar";
import Navbar from "../Navbar/navbar";
import Header from "../header/header"
import { Outlet } from "react-router-dom";

const Masterlayout=()=>{
    return(
        <div className="d-flex  vh-100">
            <div className=" ">
                <SideBar/>
            </div>
            <div className="w-100 ">
                <Navbar/>
                <Outlet/>
            </div>
        </div>
           
    )
}

export default Masterlayout;