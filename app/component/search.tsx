'use client'
 import { useState } from "react";
import food_items from "./food_items";
function SearchFoodItem(){
    const [search,setSearch]=useState("");
    const [input,setInput]=useState("");
    const filter_item=search===""?[]:food_items.filter((food)=>{
    return food.name.toLowerCase().includes(search.toLocaleLowerCase());
      });

      function handler(e:any){
          setSearch(e.target.value)
      }
     function handlerClick(){
        setInput(input);
     }
    return(
        <>
         <h1>Search food items here</h1>
         <label htmlFor="search-item">Search</label> 
         <input type="text" id="search-item" value={input} placeholder="search" onChange={handler}/>
                <br />
                <button onClick={handlerClick} value={search}>button</button>
         <br />

         <h1>Search Matching food items</h1><br />
         {
         filter_item.map((item)=>(
            <div key={item.id}>
                <h2>{item.name}</h2>
                <h2>{item.price}</h2>
                <br />
            </div>
         ))
         }
        </>
    )
}
export default SearchFoodItem;