import { createContext, useContext, useState, useEffect } from "react"

const ProjectContext = createContext()
export const MAX_ACTIVE_PROJECTS = 5

const initialProjects = [{
    id: 1,
    name: "Sistema Inventario",
    tech: "React, MySQL",
    manager: "Aldo",
    users: ["Aldo", "Janeth"],
    status: "Active"
}]

const initialTasks = [{
    id: 1,
    name: "Diseñar Dashboard",
    priority: "High",
    projectId: 1,
    done: false
}]

export function ProjectProvider({ children }) {
    const [tasks, setTasks] = useState(() => {
        try {
            const saved = localStorage.getItem("projecta_tasks")
            return saved ? JSON.parse(saved) : initialTasks
        } catch { return initialTasks }
    })

    const [projects, setProjects] = useState(() => {
        try {
            const saved = localStorage.getItem("projecta_projects")
            return saved ? JSON.parse(saved) : initialProjects
        } catch { return initialProjects }
    })

    useEffect(() => {
        localStorage.setItem("projecta_tasks", JSON.stringify(tasks))
    }, [tasks])

    useEffect(() => {
        localStorage.setItem("projecta_projects", JSON.stringify(projects))
    }, [projects])

    const activeProjectsCount = projects.filter(p => p.status === "Active").length
    const canAddProject = activeProjectsCount < MAX_ACTIVE_PROJECTS

    // Proyectos
    const addProject = (project) => {
        if (project.status === "Active" && !canAddProject) return false
        setProjects(prev => [...prev, project])
        return true
    }

    const updateProject = (updated) => {
        setProjects(prev => prev.map(p => p.id === updated.id ? updated : p))
    }

    const deleteProject = (id) => {
        setProjects(prev => prev.filter(p => p.id !== id))
        setTasks(prev => prev.filter(t => t.projectId !== id))
    }

    const toggleProjectStatus = (id) => {
        setProjects(prev => prev.map(p => {
            if (p.id !== id) return p
            const newStatus = p.status === "Active" ? "Inactive" : "Active"
            if (newStatus === "Active" && activeProjectsCount >= MAX_ACTIVE_PROJECTS) return p
            return { ...p, status: newStatus }
        }))
    }

    // Tareas
    const addTask = (task) => {
        setTasks(prev => [...prev, task])
    }

    const updateTask = (updated) => {
        setTasks(prev => prev.map(t => t.id === updated.id ? updated : t))
    }

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(t => t.id !== id))
    }

    const toggleTaskDone = (id) => {
        setTasks(prev => prev.map(t => t.id === id ? { ...t, done: !t.done } : t))
    }

    const progress = Math.max(100 - (tasks.filter(t => !t.done).length * 2), 10)

    return (
        <ProjectContext.Provider value={{
            tasks, addTask, updateTask, deleteTask, toggleTaskDone,
            projects, addProject, updateProject, deleteProject, toggleProjectStatus,
            progress, activeProjectsCount, canAddProject
        }}>
            {children}
        </ProjectContext.Provider>
    )
}

export function useProject() {
    return useContext(ProjectContext)
}