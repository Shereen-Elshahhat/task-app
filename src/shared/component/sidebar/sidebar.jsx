import React , {useState} from 'react';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';
import logo from "../../../assets/images/logo-sidebar.png"
 

const SideBar=()=>{
    const [iscollapsed ,setiscollapsed] = useState(false);
    const toggleCollapse =()=>{
        setiscollapsed(!iscollapsed)
    }
    return(
        <>
       <div className="sidebar-container">
        <Sidebar collapsed={iscollapsed}>
            <Menu >
                <div className="w-100  text-center py-4 ">
                     <img className="w-100" onClick={toggleCollapse} src={logo}  />
                </div>
                <MenuItem component={<Link to="/dashboard" />} icon={<i class="fa-regular fa-house" aria-hidden="true"></i>}> Home </MenuItem>
                <MenuItem component={<Link to="/dashboard/recipelist" />} icon={<i class="fa fa-receipt" aria-hidden="true"></i>}> Recipes</MenuItem>
                <MenuItem component={<Link to="/dashboard/categorieslist" />} icon={<i class="fa fa-table" aria-hidden="true"></i>}> Categories</MenuItem>
                <MenuItem component={<Link to="/dashboard/userlist" />} icon={<i class="fa fa-user" aria-hidden="true"></i>}> User </MenuItem>
                <MenuItem component={<Link to="/changepass" />} icon={<i class="fa fa-lock" aria-hidden="true"></i>}> Change Password </MenuItem>
                <MenuItem component={<Link to="/login" />} icon={<i class="fa fa-sign-out" aria-hidden="true"></i>}> Logout </MenuItem>
            </Menu>
        </Sidebar>;
        </div>
            
        </>

    )
}

export default SideBar;