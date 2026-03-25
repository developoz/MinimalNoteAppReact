import { BrowserRouter,Routes,Route } from "react-router-dom"
import HomePage from "./pages/HomePage"
import NoteForm from "./pages/NoteForm"
import NoteDetails from "./pages/NoteDetails"




function App() {
  

  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<HomePage/>} />
      <Route path="/create" element={<NoteForm/>} />
      <Route path="/detail/:id" element={<NoteDetails/>} />
      <Route path="/edit/:id" element={<NoteForm/>} />

    </Routes>
    
    </BrowserRouter>
      
    </>
  )
}

export default App
