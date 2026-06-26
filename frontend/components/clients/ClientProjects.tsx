const projects=[

    "Website Redesign",
    
    "Mobile Application",
    
    "Marketing Website"
    
    ];
    
    
    export default function ClientProjects(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-6
    "
    
    >
    
    
    <h2
    
    className="
    font-semibold
    text-lg
    "
    
    >
    
    Projects
    
    </h2>
    
    
    
    <div
    
    className="
    mt-5
    space-y-3
    "
    
    >
    
    
    {
    
    projects.map(project=>(
    
    
    <div
    
    key={project}
    
    className="
    rounded-xl
    bg-gray-50
    p-4
    "
    
    >
    
    {project}
    
    </div>
    
    
    ))
    
    }
    
    
    </div>
    
    
    
    </div>
    
    
    )
    
    }