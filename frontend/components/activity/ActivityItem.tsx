interface Props{

    user:string;
    
    action:string;
    
    time:string;
    
    }
    
    
    
    export default function ActivityItem({
    
    user,
    action,
    time
    
    }:Props){
    
    
    return (
    
    <div
    
    className="
    flex
    gap-4
    border-b
    pb-5
    "
    
    >
    
    
    <div
    
    className="
    h-10
    w-10
    rounded-full
    bg-black
    text-white
    flex
    items-center
    justify-center
    "
    
    >
    
    {user[0]}
    
    </div>
    
    
    
    <div>
    
    
    <p className="font-medium">
    
    {user}
    
    </p>
    
    
    <p className="text-gray-600">
    
    {action}
    
    </p>
    
    
    <p className="text-sm text-gray-400">
    
    {time}
    
    </p>
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }