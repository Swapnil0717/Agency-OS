const testimonials = [

    {
    name:"Alex Morgan",
    role:"Founder, Pixel Studio",
    text:
    "Agency OS replaced five different tools we were using daily."
    },
    
    {
    name:"Sarah Lee",
    role:"Creative Director",
    text:
    "Our team finally has one place to manage projects and clients."
    },
    
    {
    name:"David Kim",
    role:"Agency Owner",
    text:
    "The workflow is simple, fast and professional."
    }
    
    ];
    
    
    export default function Testimonials(){
    
    
    return (
    
    <section
    className="
    py-24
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
    
    Loved by agency teams
    
    </h2>
    
    
    
    <div
    className="
    mt-12
    grid
    md:grid-cols-3
    gap-6
    "
    >
    
    
    {
    testimonials.map(item=>(
    
    
    <div
    key={item.name}
    className="
    rounded-2xl
    border
    p-6
    "
    >
    
    
    <p
    className="
    text-gray-600
    "
    >
    
    "{item.text}"
    
    </p>
    
    
    <div
    className="
    mt-6
    font-semibold
    "
    >
    
    {item.name}
    
    </div>
    
    
    <div
    className="
    text-sm
    text-gray-500
    "
    >
    
    {item.role}
    
    </div>
    
    
    </div>
    
    
    ))
    }
    
    
    </div>
    
    
    </div>
    
    
    </section>
    
    
    );
    
    }