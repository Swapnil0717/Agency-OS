const payments=[


    {
    client:"Pixel Studio",
    amount:"$5000",
    date:"20 July"
    },
    
    
    {
    client:"Nova Agency",
    amount:"$2500",
    date:"25 July"
    }
    
    
    
    ];
    
    
    export default function UpcomingPayments(){
    
    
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
    
    Upcoming Payments
    
    </h2>
    
    
    
    <div className="mt-5 space-y-4">
    
    
    {
    
    payments.map(payment=>(
    
    
    <div
    
    key={payment.client}
    
    className="
    flex
    justify-between
    border-b
    pb-3
    "
    
    >
    
    
    <div>
    
    <p className="font-medium">
    
    {payment.client}
    
    </p>
    
    
    <p className="text-sm text-gray-500">
    
    Due {payment.date}
    
    </p>
    
    
    </div>
    
    
    
    <p className="font-semibold">
    
    {payment.amount}
    
    </p>
    
    
    </div>
    
    
    ))
    
    
    }
    
    
    
    </div>
    
    
    
    </div>
    
    
    )
    
    }