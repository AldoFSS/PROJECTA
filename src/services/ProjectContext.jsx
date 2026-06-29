import { createContext, useContext, useState } from "react"

const ProjectContext = createContext()

export const MAX_ACTIVE_PROJECTS = 5

export function ProjectProvider({ children }) {

    const [tasks, setTasks] = useState([
        {
            id: 1,
            name: "Diseñar Dashboard",
            priority: "High",
            projectId: 1
        }
    ])

    const [projects, setProjects] = useState([
        {
            id: 1,
            name: "Sistema Inventario",
            tech: "React, MySQL",
            manager: "Aldo",
            users: ["Aldo", "Janeth"],
            status: "Active"
        }
    ])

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

    const progress = Math.max(
        100 - (tasks.length * 2),
        10
    )

    return (
        <ProjectContext.Provider
            value={{
                tasks,
                addTask,

                projects,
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