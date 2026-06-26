const members=[

    "John Developer",
    
    "Sarah Designer",
    
    "Mike Manager"
    
    ];
    
    
    
    export default function TeamMembers(){
    
    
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
    
    Team Members
    
    </h2>
    
    
    
    <div
    
    className="
    mt-5
    space-y-3
    "
    
    >
    
    
    {
    
    members.map(member=>(
    
    
    <div
    
    key={member}
    
    className="
    flex
    items-center
    gap-3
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
    
    {member[0]}
    
    </div>
    
    
    
    <p>
    
    {member}
    
    </p>
    
    
    
    </div>
    
    
    ))
    
    
    }
    
    
    
    </div>
    
    
    
    </div>
    
    
    )
    
    }