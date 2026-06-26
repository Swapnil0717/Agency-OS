interface Props{

    title:string;
    
    description:string;
    
    children?:React.ReactNode;
    
    }
    
    
    export default function SettingsCard({
    
    title,
    description,
    children
    
    }:Props){
    
    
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
    
    {title}
    
    </h2>
    
    
    <p className="text-gray-500 mt-2">
    
    {description}
    
    </p>
    
    
    
    <div className="mt-6">
    
    {children}
    
    </div>
    
    
    
    </div>
    
    )
    
    }