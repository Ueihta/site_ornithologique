import { BrowserRouter, Routes, Route } from "react-router-dom"

import AddSpecies from "./pages/AddSpecies.jsx"
import SpeciesList from "./pages/SpeciesList.jsx"
import SpeciesDetails from "./pages/SpeciesDetails.jsx"
import SpeciesTable from "./pages/SpeciesTable.jsx"

function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<SpeciesList />} />

        <Route path="/add" element={<AddSpecies />} />

        <Route path="/species/:id" element={<SpeciesDetails />} />

        <Route path="/table" element={<SpeciesTable />} />

      </Routes>

    </BrowserRouter>

  )

}

export default App