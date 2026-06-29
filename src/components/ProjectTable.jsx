function ProjectTable({ projects }) {
    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border">
            <div className="flex justify-between mb-6">
                <h2 className="text-2xl font-bold">Proyectos recientes</h2>
                <button className="text-[#2A9D8F]">Ver todos</button>
            </div>

            <table className="w-full">
                <thead>
                    <tr className="border-b text-gray-500">
                        <th className="text-left py-4">Proyecto</th>
                        <th className="text-left">Tecnologías</th>
                        <th className="text-left">Responsable</th>
                        <th className="text-left">Usuarios</th>
                        <th className="text-left">Estado</th>
                    </tr>
                </thead>
                <tbody>
                    {projects.map(project => (
                        <tr key={project.id} className="border-b hover:bg-gray-50">
                            <td className="py-5 font-semibold">{project.name}</td>
                            <td>{project.tech}</td>
                            <td>{project.manager}</td>
                            <td>{project.users ? project.users.join(", ") : "-"}</td>
                            <td>
                                <span className="bg-green-100 text-green-700 px-3 py-2 rounded-full">
                                    {project.status}
                                </span>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default ProjectTable