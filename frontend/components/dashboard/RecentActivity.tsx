const activities=[

    "New client added",
    
    "Project status updated",
    
    "Invoice paid",
    
    "Team member invited"
    
    ];
    
    
    export default function RecentActivity(){
    
    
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
    
    Recent Activity
    
    </h3>
    
    
    
    <div
    
    className="
    mt-5
    space-y-4
    "
    
    >
    
    
    {
    activities.map(item=>(
    
    
    <p
    
    key={item}
    
    className="
    text-sm
    text-gray-600
    "
    
    >
    
    • {item}
    
    </p>
    
    
    ))
    
    }
    
    
    </div>
    
    
    
    </div>
    
    );
    
    
    }