import { useState } from "react"
import { useProject, MAX_ACTIVE_PROJECTS } from "../services/ProjectContext"
import ProjectTable from "../components/ProjectTable"
import ActivityPanel from "../components/ActivityPanel"
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import StatCard from "../components/StatCard"
import { FolderKanban, CheckCircle, Clock3, AlertTriangle } from "lucide-react"

const GEMINI_KEY = import.meta.env.VITE_GEMINI_KEY

function Dashboard() {
    const { tasks, projects, progress } = useProject()
    const [resumen, setResumen] = useState("")
    const [loadingResumen, setLoadingResumen] = useState(false)

    const getWeeklyProgress = () => {
        const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
        const counts = { Mon: 0, Tue: 0, Wed: 0, Thu: 0, Fri: 0, Sat: 0, Sun: 0 }
        tasks.forEach(task => {
            const ts = typeof task.id === "number" && task.id > 1000000000000 ? task.id : null
            if (!ts) return
            const day = new Date(ts).toLocaleDateString("en-US", { weekday: "short" })
            if (counts[day] !== undefined) counts[day]++
        })
        return days.map(day => ({ day, tareas: counts[day] }))
    }

    const weeklyData = getWeeklyProgress()

    const generarResumen = async () => {
        setLoadingResumen(true)
        setResumen("")

        const tareasAltas = tasks.filter(t => t.priority === "High" && !t.done).length
        const tareasSinProyecto = tasks.filter(t => !t.projectId).length
        const completadas = tasks.filter(t => t.done).length
        const proyectosActivos = projects.filter(p => p.status === "Active").length
        const proyectosInactivos = projects.filter(p => p.status !== "Active").length

        const prompt = `Eres un asistente de gestión de proyectos. Analiza estos datos y genera un resumen ejecutivo breve (máximo 4 oraciones) en español, directo y útil para un manager:
- Proyectos activos: ${proyectosActivos} de ${MAX_ACTIVE_PROJECTS} permitidos
- Proyectos inactivos: ${proyectosInactivos}
- Total de tareas: ${tasks.length}
- Tareas completadas: ${completadas}
- Tareas de alta prioridad pendientes: ${tareasAltas}
- Tareas sin proyecto asignado: ${tareasSinProyecto}
- Progreso general: ${progress}%
- Proyectos: ${projects.filter(p => p.status === "Active").map(p => p.name).join(", ") || "ninguno"}
Genera el resumen ejecutivo ahora.`

        try {
            const response = await fetch(
                `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`,
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        contents: [{ parts: [{ text: prompt }] }]
                    })
                }
            )
            const data = await response.json()
            const texto = data.candidates?.[0]?.content?.parts?.[0]?.text || "No se pudo generar el resumen."
            setResumen(texto)
        } catch {
            setResumen("Error al conectar con Gemini. Verifica tu API key en el archivo .env")
        } finally {
            setLoadingResumen(false)
        }
    }

    return (
        <div className="p-8 bg-[#f8f9fa] min-h-screen">
            <div className="mb-8">
                <h1 className="text-4xl font-bold text-[#264653]">Dashboard</h1>
                <p className="text-gray-500">Bienvenido a Projecta 🚀</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={FolderKanban} title="Proyectos activos" value={projects.filter(p => p.status === "Active").length} subtitle="+1 este mes" color="bg-green-100" />
                <StatCard icon={CheckCircle} title="Tareas completadas" value={tasks.filter(t => t.done).length} subtitle="65% total" color="bg-yellow-100" />
                <StatCard icon={Clock3} title="Tareas pendientes" value={tasks.filter(t => !t.done).length} subtitle="35% total" color="bg-orange-100" />
                <StatCard icon={AlertTriangle} title="Riesgo general" value="Medio" subtitle="Requiere atención" color="bg-red-100" />
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-6 mt-8">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-xl font-bold">Resumen ejecutivo IA</h2>
                        <p className="text-xs text-gray-400">Powered by Google Gemini</p>
                    </div>
                    <button
                        onClick={generarResumen}
                        disabled={loadingResumen}
                        className={`px-5 py-2 rounded-xl text-white text-sm ${loadingResumen ? "bg-gray-300 cursor-not-allowed" : "bg-[#2A9D8F] hover:bg-[#21867a]"}`}
                    >
                        {loadingResumen ? "Analizando..." : "Generar resumen"}
                    </button>
                </div>
                {resumen && (
                    <p className="text-gray-700 leading-relaxed border-l-4 border-[#2A9D8F] pl-4">
                        {resumen}
                    </p>
                )}
                {!resumen && !loadingResumen && (
                    <p className="text-gray-400 text-sm">
                        Haz clic en "Generar resumen" para obtener un análisis del estado actual.
                    </p>
                )}
            </div>

            <div className="grid lg:grid-cols-3 gap-6 mt-8">
                <div className="lg:col-span-2">
                    <ProjectTable projects={projects} />
                </div>
                <ActivityPanel />
            </div>

            <div className="grid grid-cols-1 gap-6 mt-8">
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold mb-5">Weekly Progress</h2>
                    <div className="h-72">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={weeklyData}>
                                <XAxis dataKey="day" />
                                <YAxis />
                                <Tooltip />
                                <Bar dataKey="tareas" fill="#2A9D8F" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard