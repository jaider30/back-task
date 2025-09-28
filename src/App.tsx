import { BrowserRouter, Route, Routes } from "react-router-dom"
import Homepage from "./pages/Homepage"
import Taskpage from "./pages/Taskpage"
import Navbar from "./components/Navbar"

export default function App() {
  return (
    <BrowserRouter>
      <main className="container mx-auto px-10">
        <Navbar />  
        <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/task/new" element={<Taskpage />} />
        <Route path="/task/:id" element={<Taskpage />} />
      </Routes>
      </main>
    </BrowserRouter>
  )
}
