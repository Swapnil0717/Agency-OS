const tasks=[

    "Create homepage",
    
    "Setup database",
    
    "Deploy staging"
    
    ];
    
    
    export default function RecentTasks(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-6
    "
    
    >
    
    
    <h2 className="font-semibold">
    
    Recent Tasks
    
    </h2>
    
    
    
    <div
    
    className="
    mt-5
    space-y-3
    "
    
    >
    
    
    {
    
    tasks.map(task=>(
    
    
    <div
    
    key={task}
    
    className="
    rounded-xl
    bg-gray-50
    p-4
    "
    
    >
    
    {task}
    
    </div>
    
    
    ))
    
    }
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }