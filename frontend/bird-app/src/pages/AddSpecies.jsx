import Navbar from "../components/Navbar.jsx"

function AddSpecies(){

  const submit = async (e) =>{

    e.preventDefault()

    const data = {

      name:e.target.name.value,
      lifespan:e.target.lifespan.value,
      size:e.target.size.value,
      weight:e.target.weight.value

    }

    await fetch("http://localhost:5000/species",{

      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body:JSON.stringify(data)

    })

  }

  return(

    <div>

      <Navbar/>

      <div className="page">

        <h2>Add a new species</h2>

        <form onSubmit={submit}>

          <input name="name" placeholder="Nom"/>

          <input name="lifespan" placeholder="Longévité"/>

          <input name="size" placeholder="Taille"/>

          <input name="weight" placeholder="Poids"/>

          <button type="submit">Submit</button>

        </form>

      </div>

    </div>

  )

}

export default AddSpecies