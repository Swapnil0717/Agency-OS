import {
    Users,
    FolderKanban,
    CheckSquare,
    FileText,
    Upload,
    BarChart3
  } from "lucide-react";
  
  
  const features = [
  
  {
  title:"Client Management",
  description:
  "Manage client information, communication and relationships in one place.",
  icon:Users
  },
  
  {
  title:"Project Management",
  description:
  "Create projects, track progress and keep your team aligned.",
  icon:FolderKanban
  },
  
  {
  title:"Task Management",
  description:
  "Organize work with tasks, priorities and deadlines.",
  icon:CheckSquare
  },
  
  {
  title:"Invoices",
  description:
  "Create professional invoices and manage payments.",
  icon:FileText
  },
  
  {
  title:"File Management",
  description:
  "Store and share project files securely.",
  icon:Upload
  },
  
  {
  title:"Reports",
  description:
  "Understand agency performance with powerful insights.",
  icon:BarChart3
  }
  
  ];
  
  
  
  export default function Features(){
  
  
  return (
  
  <section
  id="features"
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
  
  
  <div
  className="
  max-w-2xl
  "
  >
  
  <h2
  className="
  text-4xl
  font-bold
  tracking-tight
  "
  >
  
  Everything your agency needs
  
  </h2>
  
  
  <p
  className="
  mt-4
  text-gray-600
  "
  >
  
  Replace multiple tools with one powerful agency workspace.
  
  </p>
  
  
  </div>
  
  
  
  <div
  className="
  mt-12
  grid
  gap-6
  md:grid-cols-2
  lg:grid-cols-3
  "
  >
  
  
  {
  features.map((feature)=>(
  
  
  <div
  key={feature.title}
  className="
  rounded-2xl
  border
  p-6
  hover:shadow-lg
  transition
  "
  >
  
  
  <div
  className="
  flex
  h-12
  w-12
  items-center
  justify-center
  rounded-xl
  bg-black
  text-white
  "
  >
  
  <feature.icon size={22}/>
  
  
  </div>
  
  
  
  <h3
  className="
  mt-5
  text-xl
  font-semibold
  "
  >
  
  {feature.title}
  
  </h3>
  
  
  <p
  className="
  mt-3
  text-gray-600
  "
  >
  
  {feature.description}
  
  </p>
  
  
  
  </div>
  
  
  ))
  
  }
  
  
  
  </div>
  
  
  
  </div>
  
  
  </section>
  
  
  );
  
  }