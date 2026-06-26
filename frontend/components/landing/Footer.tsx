const links = [
    "Features",
    "Pricing",
    "Documentation",
    "Support"
    ];
    
    
    export default function Footer(){
    
    
    return (
    
    <footer
    className="
    border-t
    py-12
    "
    >
    
    
    <div
    className="
    mx-auto
    max-w-7xl
    px-6
    flex
    flex-col
    md:flex-row
    justify-between
    gap-6
    "
    >
    
    
    <div>
    
    
    <div
    className="
    text-xl
    font-bold
    "
    >
    
    Agency OS
    
    </div>
    
    
    <p
    className="
    mt-2
    text-gray-500
    "
    >
    
    The operating system for modern agencies.
    
    </p>
    
    
    </div>
    
    
    
    <div
    className="
    flex
    gap-6
    text-sm
    text-gray-600
    "
    >
    
    {
    links.map(link=>(
    
    <span key={link}>
    
    {link}
    
    </span>
    
    ))
    }
    
    
    </div>
    
    
    
    </div>
    
    
    
    </footer>
    
    
    );
    
    }