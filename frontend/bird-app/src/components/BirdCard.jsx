import { Link } from "react-router-dom"

function BirdCard({ bird }){

  return(

    <div className="card">

      <Link to={`/species/${bird.id}`}>

        <p>{bird.name}</p>

        <p>infos</p>

      </Link>

    </div>

  )

}

export default BirdCard