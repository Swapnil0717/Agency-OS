interface Props{

    status:
    "Draft"
    |
    "Sent"
    |
    "Paid"
    |
    "Overdue";
    
    }
    
    
    
    const styles={
    
    Draft:
    "bg-gray-100 text-gray-700",
    
    Sent:
    "bg-blue-100 text-blue-700",
    
    Paid:
    "bg-green-100 text-green-700",
    
    Overdue:
    "bg-red-100 text-red-700"
    
    }
    
    
    
    export default function InvoiceStatus({
    status
    }:Props){
    
    
    return (
    
    <span
    
    className={`
    px-3
    py-1
    rounded-full
    text-xs
    font-medium
    ${styles[status]}
    `}
    
    >
    
    {status}
    
    </span>
    
    )
    
    }