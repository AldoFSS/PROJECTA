import Card from "../components/Card"
import AlertCard from "../components/AlertCard"
import { dashboardData } from "../data/projectData"
import { useProject } from "../services/ProjectContext"
import ProjectTable from "../components/ProjectTable"
import ActivityPanel from "../components/ActivityPanel"

import { BarChart,Bar,XAxis,YAxis,Tooltip,ResponsiveContainer} from "recharts"
import StatCard from "../components/StatCard"
import { FolderKanban,CheckCircle,Clock3,AlertTriangle} from "lucide-react"

function Dashboard(){
    const { tasks, projects, progress }=useProject()
    return(
    <div className="p-8 bg-[#f8f9fa] min-h-screen">
        <div className="mb-8">
            <h1 className="text-4xl font-bold text-[#264653]"> Dashboard </h1>
            <p className="text-gray-500"> Bienvenido a Projecta 🚀 </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard icon={FolderKanban} title="Proyectos activos" value={projects.length} subtitle="+1 este mes" color="bg-green-100" />
            <StatCard icon={CheckCircle} title="Tareas completadas" value="128" subtitle="65% total" color="bg-yellow-100" />
            <StatCard icon={Clock3} title="Tareas pendientes" value={tasks.length} subtitle="35% total" color="bg-orange-100" />
            <StatCard icon={AlertTriangle} title="Riesgo general" value="Medio" subtitle="Requiere atención" color="bg-red-100" />
        </div>
        <div className="grid lg:grid-cols-3 gap-6 mt-8">
            <div className="lg:col-span-2">
                <ProjectTable projects={projects} />
            </div>
            <ActivityPanel/>
        </div>
        <div className="grid grid-cols-1 gap-6 mt-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <h2 className="text-xl font-bold mb-5">
                    Weekly Progress
                </h2>
                <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dashboardData.weeklyProgress}>
                            <XAxis dataKey="name"/><YAxis/>
                            <Tooltip/>
                            <Bar dataKey="progress" fill="#2A9D8F" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    </div>
)}

export default Dashboard