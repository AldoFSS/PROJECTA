import { createContext, useContext, useState, useEffect } from "react"

const ProjectContext = createContext()

export const MAX_ACTIVE_PROJECTS = 5

const initialProjects = [
    {
        id: 1,
        name: "Sistema Inventario",
        tech: "React, MySQL",
        manager: "Aldo",
        users: ["Aldo", "Janeth"],
        status: "Active"
    }
]

const initialTasks = [
    {
        id: 1,
        name: "Diseñar Dashboard",
        priority: "High",
        projectId: 1,
        done: false
    }
]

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

    const addTask = (task) => {
        setTasks(prev => [...prev, task])
    }

    const activeProjectsCount = projects.filter(p => p.status === "Active").length
    const canAddProject = activeProjectsCount < MAX_ACTIVE_PROJECTS

    const addProject = (project) => {
        if (project.status === "Active" && !canAddProject) return false
        setProjects(prev => [...prev, project])
        return true
    }

    const progress = Math.max(100 - (tasks.length * 2), 10)

    return (
        <ProjectContext.Provider
            value={{
                tasks,
                setTasks,
                addTask,
                projects,
                setProjects,
                addProject,
                progress,
                activeProjectsCount,
                canAddProject
            }}
        >
            {children}
        </ProjectContext.Provider>
    )
}

export function useProject() {
    return useContext(ProjectContext)
}