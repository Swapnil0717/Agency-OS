const steps = [

    {
    number:"01",
    title:"Create your agency workspace",
    description:
    "Setup your agency and invite your team members."
    },
    
    {
    number:"02",
    title:"Manage clients and projects",
    description:
    "Organize clients, projects and tasks in one place."
    },
    
    {
    number:"03",
    title:"Deliver and get paid",
    description:
    "Share files, send invoices and track progress."
    }
    
    ];
    
    
    export default function HowItWorks(){
    
    
    return (
    
    <section
    className="
    py-24
    bg-gray-50
    "
    >
    
    
    <div
    className="
    mx-auto
    max-w-7xl
    px-6
    "
    >
    
    
    <h2
    className="
    text-4xl
    font-bold
    "
    >
    
    How Agency OS works
    
    </h2>
    
    
    
    <div
    className="
    mt-12
    grid
    md:grid-cols-3
    gap-8
    "
    >
    
    
    {
    steps.map(step=>(
    
    
    <div
    key={step.number}
    className="
    rounded-2xl
    border
    bg-white
    p-8
    "
    >
    
    
    <div
    className="
    text-4xl
    font-bold
    "
    >
    
    {step.number}
    
    </div>
    
    
    <h3
    className="
    mt-5
    text-xl
    font-semibold
    "
    >
    
    {step.title}
    
    </h3>
    
    
    <p
    className="
    mt-3
    text-gray-600
    "
    >
    
    {step.description}
    
    </p>
    
    
    </div>
    
    
    ))
    }
    
    
    </div>
    
    
    </div>
    
    
    </section>
    
    
    );
    
    
    }