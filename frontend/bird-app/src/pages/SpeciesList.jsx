import { useEffect, useState } from "react"
import Navbar from "../components/Navbar.jsx"
import BirdCard from "../components/BirdCard.jsx"

function SpeciesList(){

  const [birds,setBirds]=useState([])

  useEffect(()=>{

    fetch("http://localhost:5000/species")
    .then(res=>res.json())
    .then(data=>setBirds(data))

  },[])

  return(

    <div>

      <Navbar/>

      <div className="page">

        {birds.map(bird => (

          <BirdCard key={bird.id} bird={bird}/>

        ))}

      </div>

    </div>

  )

}

export default SpeciesList