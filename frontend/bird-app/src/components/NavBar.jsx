import { Link } from "react-router-dom"

function Navbar(){

  return(

    <div className="header">

      <h1>Ornithologie</h1>

      <div className="menu">

        <Link to="/">Accueil</Link>
        <Link to="/add">Ajouter</Link>
        <Link to="/table">Tableau</Link>

      </div>

    </div>

  )

}

export default Navbar