const roles=[


    {
    name:"Owner",
    clients:"Full",
    projects:"Full",
    invoices:"Full"
    },
    
    
    {
    name:"Manager",
    clients:"Manage",
    projects:"Manage",
    invoices:"View"
    },
    
    
    {
    name:"Developer",
    clients:"View",
    projects:"Assigned",
    invoices:"No"
    },
    
    
    {
    name:"Client",
    clients:"Own",
    projects:"View",
    invoices:"View"
    }
    
    
    ];
    
    
    
    export default function RolePermissionTable(){
    
    
    return (
    
    <div
    
    className="
    rounded-2xl
    border
    bg-white
    overflow-hidden
    "
    
    >
    
    
    <table
    
    className="
    w-full
    "
    
    >
    
    
    <thead
    
    className="
    border-b
    "
    
    >
    
    <tr>
    
    
    <th className="text-left p-5">
    
    Role
    
    </th>
    
    
    <th className="text-left p-5">
    
    Clients
    
    </th>
    
    
    <th className="text-left p-5">
    
    Projects
    
    </th>
    
    
    <th className="text-left p-5">
    
    Invoices
    
    </th>
    
    
    </tr>
    
    </thead>
    
    
    
    <tbody>
    
    
    {
    
    roles.map(role=>(
    
    
    <tr
    
    key={role.name}
    
    className="
    border-b
    "
    
    >
    
    
    <td className="p-5 font-medium">
    
    {role.name}
    
    </td>
    
    
    <td className="p-5">
    
    {role.clients}
    
    </td>
    
    
    <td className="p-5">
    
    {role.projects}
    
    </td>
    
    
    <td className="p-5">
    
    {role.invoices}
    
    </td>
    
    
    </tr>
    
    
    ))
    
    
    }
    
    
    
    </tbody>
    
    
    </table>
    
    
    
    </div>
    
    )
    
    }