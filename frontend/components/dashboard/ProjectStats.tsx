const projects=[

    {
    name:"Website",
    value:"Completed"
    },
    
    {
    name:"Mobile App",
    value:"In Progress"
    },
    
    {
    name:"Dashboard",
    value:"Review"
    }
    
    ];
    
    
    
    export default function ProjectStats(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-8
    "
    
    >
    
    
    <h2 className="text-xl font-semibold">
    
    Project Status
    
    </h2>
    
    
    
    <div className="mt-6 space-y-4">
    
    
    {
    
    projects.map(project=>(
    
    
    <div
    
    key={project.name}
    
    className="
    flex
    justify-between
    border-b
    pb-3
    "
    
    >
    
    
    <span>
    
    {project.name}
    
    </span>
    
    
    <span className="text-gray-500">
    
    {project.value}
    
    </span>
    
    
    </div>
    
    
    ))
    
    
    }
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }