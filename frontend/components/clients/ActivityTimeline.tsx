const activities=[

    "Client created",
    
    "Website project started",
    
    "Invoice #102 paid",
    
    "New file uploaded"
    
    ];
    
    
    
    export default function ActivityTimeline(){
    
    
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
    
    Activity
    
    </h2>
    
    
    
    <div
    
    className="
    mt-5
    space-y-4
    "
    
    >
    
    
    {
    
    activities.map(item=>(
    
    
    <div
    
    key={item}
    
    className="
    text-sm
    text-gray-600
    "
    
    >
    
    ● {item}
    
    </div>
    
    
    ))
    
    }
    
    
    </div>
    
    
    </div>
    
    )
    
    }