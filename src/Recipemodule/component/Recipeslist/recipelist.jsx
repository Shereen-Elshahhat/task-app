import React ,{useEffect, useState} from "react";
import Header from "../../../shared/component/header/header";
import hederimg from "../../../assets/images/boy.png";
import axios from 'axios';



const Recipelist=()=>{
    const BASE_URL= 'https://upskilling-egypt.com:3006/'
    const [recipeslist,setRecipesList] = useState([])
    const getAllRecipes =async()=>{
        try {
            let response =await axios.get('https://upskilling-egypt.com:3006/api/v1/Recipe/?pageSize=5&pageNumber=1',{headers:{Authorization:`Bearer ${localStorage.getItem('token')}`}});
           setRecipesList(response.data.data);
            
        } catch (error) {
            console.log(error)
        }
    }
    useEffect(()=>{
        getAllRecipes()
    },[])
    return(
        <>
        <Header title={'Recipe List'} description={'This is a of the application , you can now see the options'} imgurl={hederimg} />
         <div className="home-details bg-white d-flex justify-content-between align-items-center p-4">
            <div className="caption">
              <h4>Recipe table datails</h4>
              <p>you can check all details</p>
            </div>
            <button  className="btn btn-success">Add new item </button>
        </div>

        <div className="table-container p-3">
            <table class="table table-striped table-hover bg-danger">
                <thead className="">
                    <tr >
                    <th scope="col">id</th>
                    <th scope="col">name</th>
                    <th scope="col">imagePath</th>
                    <th scope="col">description</th>
                    <th scope="col">price</th>
                    <th scope="col">creationDate</th>
                    {/* <th scope="col">modificationDate</th> */}
                    <th scope="col">tag</th>
                    <th scope="col">category</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        recipeslist.map(recipe=>
                            <tr>
                                <th scope="row">{recipe.id} </th>
                                <td>{recipe.name}</td>
                                <td><img src={`${BASE_URL}${recipe.imagePath}`} className='imgsize'/></td>
                                <td>{recipe.description}</td>
                                <td>{recipe.price}</td>
                                <td>{recipe.creationDate}</td>
                                {/* <td>{recipe.modificationDate}</td> */}
                                <td>{recipe.tag.name}</td>
                                <td>{recipe.category[0].name}</td>
                              
                              
                            </tr>

                        )
                    }
                </tbody>
            </table>

        </div>
        
        </>

    )
}

export default Recipelist;