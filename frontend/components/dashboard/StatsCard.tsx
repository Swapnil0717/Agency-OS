interface Props {

    title:string;
    
    value:string;
    
    }
    
    
    export default function StatsCard({
    
    title,
    
    value
    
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
    
    
    <p
    
    className="
    text-sm
    text-gray-500
    "
    
    >
    
    {title}
    
    </p>
    
    
    <h2
    
    className="
    mt-3
    text-3xl
    font-bold
    "
    
    >
    
    {value}
    
    </h2>
    
    
    </div>
    
    );
    
    
    }