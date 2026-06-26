const stats=[

    {
    title:"Projects",
    value:"8"
    },
    
    {
    title:"Invoices",
    value:"12"
    },
    
    {
    title:"Files",
    value:"34"
    }
    
    ];
    
    
    
    export default function ClientStats(){
    
    
    return (
    
    <div
    
    className="
    grid
    md:grid-cols-3
    gap-6
    "
    
    >
    
    
    {
    
    stats.map(item=>(
    
    
    <div
    
    key={item.title}
    
    className="
    rounded-2xl
    border
    bg-white
    p-6
    "
    
    >
    
    
    <p
    
    className="
    text-gray-500
    text-sm
    "
    
    >
    
    {item.title}
    
    </p>
    
    
    <h2
    
    className="
    text-3xl
    font-bold
    mt-2
    "
    
    >
    
    {item.value}
    
    </h2>
    
    
    
    </div>
    
    
    ))
    
    }
    
    
    
    </div>
    
    )
    
    }