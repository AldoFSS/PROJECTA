import { useState } from "react"
import TaskForm from "../components/TaskForm"
import { useProject } from "../services/ProjectContext"

function Tasks() {
    const { tasks, addTask, updateTask, deleteTask, toggleTaskDone, projects } = useProject()

    const [filterProject, setFilterProject] = useState("")
    const [filterPriority, setFilterPriority] = useState("")
    const [filterStatus, setFilterStatus] = useState("")
    const [editingId, setEditingId] = useState(null)
    const [editForm, setEditForm] = useState({})

    const getProjectName = (projectId) => {
        const p = projects.find(p => p.id === projectId)
        return p ? p.name : "Sin proyecto"
    }

    const getProjectManager = (projectId) => {
        const p = projects.find(p => p.id === projectId)
        return p ? p.manager : "-"
    }

    const filteredTasks = tasks.filter(task => {
        if (filterProject && task.projectId !== Number(filterProject)) return false
        if (filterPriority && task.priority !== filterPriority) return false
        if (filterStatus === "done" && !task.done) return false
        if (filterStatus === "pending" && task.done) return false
        return true
    })

    const startEdit = (task) => {
        setEditingId(task.id)
        setEditForm({ name: task.name, priority: task.priority, projectId: task.projectId })
    }

    const saveEdit = (task) => {
        updateTask({ ...task, ...editForm, projectId: Number(editForm.projectId) })
        setEditingId(null)
    }

    const handleDelete = (id, name) => {
        if (window.confirm(`¿Eliminar la tarea "${name}"?`)) deleteTask(id)
    }

    const priorityColor = {
        High: "bg-red-100 text-red-700",
        Medium: "bg-yellow-100 text-yellow-700",
        Low: "bg-green-100 text-green-700"
    }

    return (
        <div className="p-10 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold">Tasks</h1>
            <p className="text-gray-500 mb-8">Gestión de tareas del proyecto</p>

            <div className="grid grid-cols-2 gap-6">
                <TaskForm addTask={addTask} projects={projects} />

                <div className="bg-white p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold mb-4">Lista de tareas</h2>

                    {/* Filtros */}
                    <div className="flex gap-2 mb-5 flex-wrap">
                        <select
                            value={filterProject}
                            onChange={e => setFilterProject(e.target.value)}
                            className="border rounded-lg p-2 text-sm flex-1"
                        >
                            <option value="">Todos los proyectos</option>
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>

                        <select
                            value={filterPriority}
                            onChange={e => setFilterPriority(e.target.value)}
                            className="border rounded-lg p-2 text-sm flex-1"
                        >
                            <option value="">Toda prioridad</option>
                            <option>High</option>
                            <option>Medium</option>
                            <option>Low</option>
                        </select>

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                            className="border rounded-lg p-2 text-sm flex-1"
                        >
                            <option value="">Todas</option>
                            <option value="pending">Pendientes</option>
                            <option value="done">Completadas</option>
                        </select>
                    </div>

                    <div className="space-y-3">
                        {filteredTasks.length === 0 && (
                            <p className="text-gray-400 text-sm text-center py-6">
                                No hay tareas con estos filtros.
                            </p>
                        )}

                        {filteredTasks.map(task => (
                            <div
                                key={task.id}
                                className={`p-4 border rounded-xl transition-all ${task.done ? "bg-gray-50 opacity-70" : "bg-white"}`}
                            >
                                {editingId === task.id ? (
                                    <div className="space-y-2">
                                        <input
                                            value={editForm.name}
                                            onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                            className="w-full border rounded-lg p-2 text-sm"
                                        />
                                        <select
                                            value={editForm.projectId}
                                            onChange={e => setEditForm({ ...editForm, projectId: e.target.value })}
                                            className="w-full border rounded-lg p-2 text-sm"
                                        >
                                            {projects.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                        <select
                                            value={editForm.priority}
                                            onChange={e => setEditForm({ ...editForm, priority: e.target.value })}
                                            className="w-full border rounded-lg p-2 text-sm"
                                        >
                                            <option>High</option>
                                            <option>Medium</option>
                                            <option>Low</option>
                                        </select>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => saveEdit(task)}
                                                className="bg-[#2A9D8F] text-white px-3 py-1 rounded-lg text-sm flex-1"
                                            >
                                                Guardar
                                            </button>
                                            <button
                                                onClick={() => setEditingId(null)}
                                                className="bg-gray-200 px-3 py-1 rounded-lg text-sm flex-1"
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={task.done}
                                            onChange={() => toggleTaskDone(task.id)}
                                            className="mt-1 w-4 h-4 accent-[#2A9D8F] cursor-pointer"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-bold text-sm ${task.done ? "line-through text-gray-400" : ""}`}>
                                                {task.name}
                                            </h3>
                                            <p className="text-xs text-[#2A9D8F] font-medium mt-0.5">
                                                {getProjectName(task.projectId)}
                                            </p>
                                            <p className="text-xs text-gray-400">
                                                Responsable: {getProjectManager(task.projectId)}
                                            </p>
                                            <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>
                                                {task.priority}
                                            </span>
                                        </div>
                                        <div className="flex gap-1 shrink-0">
                                            <button
                                                onClick={() => startEdit(task)}
                                                className="text-blue-500 text-xs border border-blue-200 px-2 py-1 rounded hover:bg-blue-50"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task.id, task.name)}
                                                className="text-red-500 text-xs border border-red-200 px-2 py-1 rounded hover:bg-red-50"
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Tasks