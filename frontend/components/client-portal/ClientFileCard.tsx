interface Props{

    name:string;
    
    type:string;
    
    }
    
    
    
    export default function ClientFileCard({
    
    name,
    type
    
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
    
    {name}
    
    </h2>
    
    
    <p
    
    className="
    text-sm
    text-gray-500
    mt-2
    "
    
    >
    
    {type}
    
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
    
    Download
    
    </button>
    
    
    </div>
    
    )
    
    }