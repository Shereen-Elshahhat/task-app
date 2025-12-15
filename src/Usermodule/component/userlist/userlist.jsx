import React from "react";
import Header from "../../../shared/component/header/header"
import hederimg from "../../../assets/images/boy.png"


const Userlist=()=>{
    return(
          <>
        <Header title={'User List'} description={'You can now add your items that any user can order it from the Application and you can edit'} imgurl={hederimg} />
        <div className="home-details bg-white d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>User table datails</h4>
              <p>you can check all details</p>
            </div>
        </div>

        <div className="table-container p-3">
            <table class="table table-striped table-hover">
                <thead >
                    <tr >
                    <th scope="col">Item Name</th>
                    <th scope="col">Image</th>
                    <th scope="col">Price</th>
                    <th scope="col">Description</th>
                    <th scope="col">Discound</th>
                    <th scope="col">Category</th>
                    </tr>
                </thead>
                <tbody>
                    
                </tbody>
            </table>
            </div>
        </>

    )
}

export default Userlist;