interface Props{

    name:string;
    
    progress:number;
    
    status:string;
    
    }
    
    
    export default function ClientProjectCard({
    
    name,
    progress,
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
    
    
    <h2 className="font-semibold text-lg">
    
    {name}
    
    </h2>
    
    
    
    <p className="text-sm text-gray-500 mt-2">
    
    {status}
    
    </p>
    
    
    
    
    <div className="mt-5">
    
    
    <div
    
    className="
    flex
    justify-between
    text-sm
    mb-2
    "
    
    >
    
    
    <span>
    
    Progress
    
    </span>
    
    
    <span>
    
    {progress}%
    
    </span>
    
    
    </div>
    
    
    
    <div
    
    className="
    h-2
    bg-gray-200
    rounded-full
    "
    
    >
    
    
    <div
    
    className="
    h-2
    bg-black
    rounded-full
    "
    
    style={{
    width:`${progress}%`
    }}
    
    
    />
    
    
    </div>
    
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }