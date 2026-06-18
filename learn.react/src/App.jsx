import React from 'react'
import Cards from './assets/cards.jsx'




const App = () => {

  const jobOpenings = [
  {
    brandLogo: "https://logo.clearbit.com/google.com",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Junior Level",
    tag2: "Full Time",
    salary: "$95,000/year",
    location: "Mountain View, CA, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/microsoft.com",
    companyName: "Microsoft",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Senior Level",
    tag2: "Full Time",
    salary: "$145,000/year",
    location: "Redmond, WA, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Software Engineer",
    tag1: "Junior Level",
    tag2: "Full Time",
    salary: "$110,000/year",
    location: "Seattle, WA, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/meta.com",
    companyName: "Meta",
    datePosted: "2 weeks ago",
    post: "Backend Developer",
    tag1: "Senior Level",
    tag2: "Part Time",
    salary: "$160,000/year",
    location: "Menlo Park, CA, USA"
  },
  {
    brandLogo: "https://logo.clearbit.com/apple.com",
    companyName: "Apple",
    datePosted: "4 days ago",
    post: "Full Stack Developer",
    tag1: "Junior Level",
    tag2: "Full Time",
    salary: "$125,000/year",
    location: "Cupertino, CA, USA"
  }
];

  return (
    <div className='parent'>
      
    {jobOpenings.map (function (elem, idx) {

     return <div key={idx}>
      <Cards companyName={elem.companyName} post={elem.post}  date={elem.datePosted} salary={elem.salary} tag1={elem.tag1} tag={elem.tag2} location={elem.location }/>
      </div>
    })}
      </div>
    
  )
}

export default App

// loacation={props.loacation} post={elem.post} date={elem.datePosted} salary={elem.salary} tag1={elem.tag1} tag={elem.tag2}