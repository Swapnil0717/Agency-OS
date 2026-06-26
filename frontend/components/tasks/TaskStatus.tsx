interface Props{

    status:
    "Todo"
    |
    "In Progress"
    |
    "Review"
    |
    "Completed";
    
    }
    
    
    const styles={
    
    Todo:
    "bg-gray-100 text-gray-700",
    
    "In Progress":
    "bg-yellow-100 text-yellow-700",
    
    Review:
    "bg-blue-100 text-blue-700",
    
    Completed:
    "bg-green-100 text-green-700"
    
    }
    
    
    
    export default function TaskStatus({status}:Props){
    
    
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