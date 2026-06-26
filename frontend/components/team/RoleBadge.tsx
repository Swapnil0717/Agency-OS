interface Props{

    role:
    "Owner"
    |
    "Manager"
    |
    "Developer"
    |
    "Client";
    
    }
    
    
    const styles={
    
    Owner:
    "bg-black text-white",
    
    Manager:
    "bg-blue-100 text-blue-700",
    
    Developer:
    "bg-green-100 text-green-700",
    
    Client:
    "bg-gray-100 text-gray-700"
    
    }
    
    
    
    export default function RoleBadge({
    role
    }:Props){
    
    
    return (
    
    <span
    
    className={`
    px-3
    py-1
    rounded-full
    text-xs
    font-medium
    ${styles[role]}
    `}
    
    >
    
    {role}
    
    </span>
    
    )
    
    }