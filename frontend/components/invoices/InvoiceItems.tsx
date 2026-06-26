const items=[


    {
    name:"Website Design",
    qty:1,
    price:"$3000"
    },
    
    
    {
    name:"Development",
    qty:1,
    price:"$2000"
    }
    
    
    
    ];
    
    
    
    export default function InvoiceItems(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-8
    "
    
    >
    
    
    <h2 className="text-lg font-semibold">
    
    Items
    
    </h2>
    
    
    
    <div
    
    className="
    mt-6
    space-y-4
    "
    
    >
    
    
    {
    
    items.map(item=>(
    
    
    <div
    
    key={item.name}
    
    className="
    flex
    justify-between
    border-b
    pb-4
    "
    
    >
    
    
    <div>
    
    
    <p className="font-medium">
    
    {item.name}
    
    </p>
    
    
    <p className="text-sm text-gray-500">
    
    Quantity: {item.qty}
    
    </p>
    
    
    </div>
    
    
    
    
    <p className="font-semibold">
    
    {item.price}
    
    </p>
    
    
    
    </div>
    
    
    ))
    
    
    }
    
    
    
    </div>
    
    
    
    <div
    
    className="
    mt-6
    flex
    justify-between
    text-xl
    font-bold
    "
    
    >
    
    
    <span>
    
    Total
    
    </span>
    
    
    <span>
    
    $5000
    
    </span>
    
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }