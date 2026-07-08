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

    const filteredTasks = tasks.filter(task => {
        if (filterProject && task.projectId !== Number(filterProject)) return false
        if (filterPriority && task.priority !== filterPriority) return false
        if (filterStatus === "done" && !task.done) return false
        if (filterStatus === "pending" && task.done) return false
        return true
    })

    const startEdit = (task) => {
        setEditingId(task.id)
        setEditForm({ 
            name: task.name, 
            priority: task.priority, 
            projectId: task.projectId,
            assignedUser: task.assignedUser || "" 
        })
    }

    const saveEdit = (task) => {
        updateTask({ ...task, ...editForm, projectId: Number(editForm.projectId) })
        setEditingId(null)
    }

    const handleDelete = (id, name) => {
        if (window.confirm(`¿Eliminar la tarea "${name}"?`)) deleteTask(id)
    }

    const priorityColor = {
        High: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
        Medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400",
        Low: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
    }

    // Obtener usuarios del proyecto en edición para el menú desplegable interno de la lista
    const currentEditingProject = projects.find(p => p.id === Number(editForm.projectId))
    const editingProjectUsers = currentEditingProject?.users || []

    return (
        <div className="p-10 bg-gray-100 dark:bg-gray-900 min-h-screen transition-colors">
            <h1 className="text-4xl font-bold dark:text-white">Tasks</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-8">Gestión de tareas del proyecto</p>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
                {/* Lado Izquierdo: Formulario */}
                <TaskForm addTask={addTask} projects={projects} />

                {/* Lado Derecho: Contenedor Principal de la Lista */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-lg">
                    <h2 className="text-xl font-bold mb-4 dark:text-white">Lista de tareas</h2>

                    {/* Barra de Filtros */}
                    <div className="flex gap-2 mb-5 flex-wrap">
                        <select
                            value={filterProject}
                            onChange={e => setFilterProject(e.target.value)}
                            className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2 text-sm flex-1 focus:outline-none"
                        >
                            <option value="">Todos los proyectos</option>
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>

                        <select
                            value={filterPriority}
                            onChange={e => setFilterPriority(e.target.value)}
                            className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2 text-sm flex-1 focus:outline-none"
                        >
                            <option value="">Toda prioridad</option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>

                        <select
                            value={filterStatus}
                            onChange={e => setFilterStatus(e.target.value)}
                            className="border dark:border-gray-600 dark:bg-gray-700 dark:text-white rounded-lg p-2 text-sm flex-1 focus:outline-none"
                        >
                            <option value="">Todas</option>
                            <option value="pending">Pendientes</option>
                            <option value="done">Completadas</option>
                        </select>
                    </div>

                    {/* Listado de Tareas */}
                    <div className="space-y-3">
                        {filteredTasks.length === 0 && (
                            <p className="text-gray-400 text-sm text-center py-6">
                                No hay tareas con estos filtros.
                            </p>
                        )}

                        {filteredTasks.map(task => (
                            <div
                                key={task.id}
                                className={`p-4 border dark:border-gray-700 rounded-xl transition-all ${
                                    task.done ? "bg-gray-50 dark:bg-gray-800/40 opacity-60" : "bg-white dark:bg-gray-700"
                                }`}
                            >
                                {editingId === task.id ? (
                                    /* MODO EDICIÓN EN LÍNEA */
                                    <div className="space-y-2">
                                        <input
                                            value={editForm.name}
                                            onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                                            className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg p-2 text-sm"
                                            placeholder="Nombre de la tarea"
                                        />
                                        <select
                                            value={editForm.projectId}
                                            onChange={e => setEditForm({ ...editForm, projectId: e.target.value })}
                                            className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg p-2 text-sm"
                                        >
                                            {projects.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                        
                                        {editingProjectUsers.length > 0 && (
                                            <select
                                                value={editForm.assignedUser}
                                                onChange={e => setEditForm({ ...editForm, assignedUser: e.target.value })}
                                                className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg p-2 text-sm"
                                            >
                                                <option value="">Sin Asignar</option>
                                                {editingProjectUsers.map(u => (
                                                    <option key={u} value={u}>{u}</option>
                                                ))}
                                            </select>
                                        )}

                                        <select
                                            value={editForm.priority}
                                            onChange={e => setEditForm({ ...editForm, priority: e.target.value })}
                                            className="w-full border dark:border-gray-600 dark:bg-gray-800 dark:text-white rounded-lg p-2 text-sm"
                                        >
                                            <option value="High">High</option>
                                            <option value="Medium">Medium</option>
                                            <option value="Low">Low</option>
                                        </select>
                                        
                                        <div className="flex gap-2 pt-1">
                                            <button
                                                onClick={() => saveEdit(task)}
                                                className="bg-[#2A9D8F] text-white px-3 py-1.5 rounded-lg text-sm flex-1 font-medium hover:bg-[#21867a]"
                                            >
                                                Guardar
                                            </button>
                                            <button
                                                onClick={() => setEditingId(null)}
                                                className="bg-gray-200 dark:bg-gray-600 dark:text-white px-3 py-1.5 rounded-lg text-sm flex-1 font-medium hover:bg-gray-300 dark:hover:bg-gray-500"
                                            >
                                                Cancelar
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    /* MODO VISTA NORMAL */
                                    <div className="flex items-start gap-3">
                                        <input
                                            type="checkbox"
                                            checked={task.done}
                                            onChange={() => toggleTaskDone(task.id)}
                                            className="mt-1 w-4 h-4 accent-[#2A9D8F] cursor-pointer"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <h3 className={`font-bold text-sm dark:text-white ${task.done ? "line-through text-gray-400 dark:text-gray-500" : ""}`}>
                                                {task.name}
                                            </h3>
                                            <p className="text-xs text-[#2A9D8F] font-semibold mt-0.5">
                                                {getProjectName(task.projectId)}
                                            </p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                                                Asignado a: <span className="font-medium">{task.assignedUser || "Mánager"}</span>
                                            </p>
                                            <span className={`inline-block mt-1.5 text-[11px] font-medium px-2 py-0.5 rounded-full ${priorityColor[task.priority]}`}>
                                                {task.priority}
                                            </span>
                                        </div>
                                        <div className="flex gap-1 shrink-0">
                                            <button
                                                onClick={() => startEdit(task)}
                                                className="text-blue-500 text-xs border border-blue-200 dark:border-blue-800 px-2 py-1 rounded hover:bg-blue-50 dark:hover:bg-blue-900/20"
                                            >
                                                Editar
                                            </button>
                                            <button
                                                onClick={() => handleDelete(task.id, task.name)}
                                                className="text-red-500 text-xs border border-red-200 dark:border-red-800 px-2 py-1 rounded hover:bg-red-50 dark:hover:bg-red-900/20"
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