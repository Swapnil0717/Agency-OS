interface Props {

    params:{
    id:string
    }
    
    }
    
    
    export default function TeamMemberPage({
    
    params
    
    }:Props){
    
    
    return (
    
    <div
    
    className="
    space-y-8
    "
    
    >
    
    
    <h1
    
    className="
    text-3xl
    font-bold
    "
    
    >
    
    Team Member
    
    </h1>
    
    
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    p-8
    "
    
    >
    
    
    <p>
    
    Member ID:
    
    {params.id}
    
    </p>
    
    
    <p className="mt-3 text-gray-500">
    
    Team member details will appear here.
    
    </p>
    
    
    </div>
    
    
    
    </div>
    
    )
    
    }