const data=[

    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun"
    
    ];
    
    
    export default function RevenueOverview(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-8
    "
    
    >
    
    
    <div className="flex justify-between">
    
    
    <h2 className="text-xl font-semibold">
    
    Revenue Overview
    
    </h2>
    
    
    <p className="font-bold text-2xl">
    
    $42,500
    
    </p>
    
    
    </div>
    
    
    
    
    <div
    
    className="
    mt-8
    flex
    items-end
    gap-5
    h-40
    "
    
    >
    
    
    {
    
    data.map((month,index)=>(
    
    
    <div
    
    key={month}
    
    className="
    flex-1
    "
    
    >
    
    
    <div
    
    className="
    bg-black
    rounded-t-xl
    "
    
    style={{
    
    height:`${40 + index * 15}px`
    
    }}
    
    />
    
    
    
    <p
    
    className="
    text-xs
    text-center
    mt-2
    "
    
    >
    
    {month}
    
    </p>
    
    
    </div>
    
    
    ))
    
    
    }
    
    
    </div>
    
    
    
    </div>
    
    
    )
    
    }