const projects=[

    {
    name:"Website Redesign",
    progress:"80%"
    },
    
    {
    name:"Mobile App",
    progress:"55%"
    },
    
    {
    name:"Marketing Campaign",
    progress:"35%"
    }
    
    ];
    
    
    export default function ProjectOverview(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-6
    "
    
    >
    
    
    <h3
    
    className="
    font-semibold
    "
    
    >
    
    Project Progress
    
    </h3>
    
    
    
    <div className="
    mt-6
    space-y-5
    ">
    
    
    {
    projects.map(project=>(
    
    
    <div
    
    key={project.name}
    
    >
    
    
    <div
    
    className="
    flex
    justify-between
    text-sm
    "
    
    >
    
    <span>
    {project.name}
    </span>
    
    <span>
    {project.progress}
    </span>
    
    
    </div>
    
    
    
    
    <div
    
    className="
    mt-2
    h-2
    rounded-full
    bg-gray-100
    "
    
    >
    
    
    <div
    
    className="
    h-full
    rounded-full
    bg-black
    "
    
    style={{
    
    width:
    project.progress
    
    }}
    
    />
    
    
    </div>
    
    
    
    </div>
    
    
    ))
    
    }
    
    
    </div>
    
    
    
    </div>
    
    
    );
    
    
    }