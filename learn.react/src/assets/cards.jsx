import React from 'react'
import { Bookmark } from 'lucide-react'

const Cards = (props) => {
  console.log(props.companyName)
  return (
    <div className="card">
       <div className="top">
        <img src={props.image} alt="Image" />
        <button>save<Bookmark  size ={13}/></button>
       </div>
       <div className="center">
         <div className="company-row">
           <h3>{props.companyName}</h3>
           <span>{props.date}</span>
         </div>
         <h2>{props.post}</h2>
         <div className="tags">
           <h4>{props.tag1}</h4>
           <h4>{props.tag}</h4>
         </div>
       </div>
     
         <div className="bottom">
    
            <div>
              <h3>{props.salary}</h3>
              <p>{props.location}</p>
            </div>
            <button>Apply Now</button>
          </div>
         </div>
  )

}  

export default Cards