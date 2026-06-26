const tasks=[

    "Fix client dashboard bug",
    
    "Review invoice payment",
    
    "Upload project assets",
    
    "Complete UI testing"
    
    ];
    
    
    export default function TaskOverview(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-6
    "
    
    >
    
    
    <h3 className="font-semibold">
    
    Pending Tasks
    
    </h3>
    
    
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
    p-3
    text-sm
    "
    
    >
    
    {task}
    
    </div>
    
    
    ))
    
    }
    
    
    </div>
    
    
    </div>
    
    
    );
    
    
    }