interface Props{

    type:string;
    
    }
    
    
    
    const colors={
    
    project:
    "bg-blue-100 text-blue-700",
    
    invoice:
    "bg-green-100 text-green-700",
    
    file:
    "bg-purple-100 text-purple-700",
    
    task:
    "bg-orange-100 text-orange-700"
    
    }
    
    
    
    export default function NotificationBadge({
    
    type
    
    }:Props){
    
    
    return (
    
    <span
    
    className={`
    px-3
    py-1
    rounded-full
    text-xs
    font-medium
    ${colors[type as keyof typeof colors]}
    `}
    
    >
    
    {type}
    
    </span>
    
    )
    
    }