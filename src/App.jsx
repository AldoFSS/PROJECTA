import { BrowserRouter, Routes, Route } from "react-router-dom"
import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"
import Projects from "./pages/Projects"
import Tasks from "./pages/Tasks"
import Dependencies from "./pages/Dependencies"
import Knowledge from "./pages/Knowledge"
import Kanban from "./pages/Kanban"
import Navbar from "./components/Navbar"

function App(){
    return(
    <BrowserRouter>
    <div className="flex">
        <Sidebar/>
        <div className="ml-64 flex-1">
            <Navbar/>
            <Routes>
                <Route path="/" element={<Dashboard/>}/>
                <Route path="/projects" element={<Projects/>}/>
                <Route path="/tasks" element={<Tasks/>}/>
                <Route path="/kanban" element={<Kanban/>}/>
                <Route path="/dependencies" element={<Dependencies/>}/>
                <Route path="/knowledge" element={<Knowledge/>}/>
            </Routes>
        </div>
    </div>
    </BrowserRouter>
    )
}

export default App