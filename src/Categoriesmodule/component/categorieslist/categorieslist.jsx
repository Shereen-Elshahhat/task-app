import React ,{useEffect, useState} from "react";
import Header from "../../../shared/component/header/header"
import hederimg from "../../../assets/images/boy.png"
import axios from 'axios';



const Categorieslist=()=>{
    const [categorieslist,setCategoriesList] = useState([])
    const getAllCategories =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Category/?pageSize=10&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
            setCategoriesList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        getAllCategories()
    },[])
    return(
         <>
        <Header title={'Categories List'} description={'You can now add your items that any user can order it from the Application and you can edit'} imgurl={hederimg} />
         <div className="home-details bg-white d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>Category table details</h4>
              <p>you can check all details</p>
            </div>
            <button className="btn btn-success">Create new category</button>
        </div>
        <div className="table-container p-3">
            <table class="table table-striped table-hover">
                <thead >
                    <tr >
                    <th scope="col">#</th>
                    <th scope="col">Categories</th>
                    <th scope="col">Categories Creation Data</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        categorieslist.map(category=>
                            <tr>
                                <th scope="row">{category.id} </th>
                                <td>{category.name}</td>
                                <td>{category.creationDate}</td>
                            </tr>

                        )
                    }
                </tbody>
            </table>

        </div>
        </>


    )
}

export default Categorieslist;