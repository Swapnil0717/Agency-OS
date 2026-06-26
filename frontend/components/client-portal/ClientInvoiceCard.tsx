interface Props{

    id:string;
    
    amount:string;
    
    status:string;
    
    }
    
    
    
    export default function ClientInvoiceCard({
    
    id,
    amount,
    status
    
    }:Props){
    
    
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
    
    Invoice #{id}
    
    </h2>
    
    
    
    <p className="mt-3">
    
    {amount}
    
    </p>
    
    
    
    <p className="text-sm text-gray-500">
    
    {status}
    
    </p>
    
    
    
    <button
    
    className="
    mt-5
    border
    rounded-xl
    px-4
    py-2
    "
    
    >
    
    View Invoice
    
    </button>
    
    
    
    </div>
    
    )
    
    }