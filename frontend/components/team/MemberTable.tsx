import MemberCard from "./MemberCard";


const members=[


{
id:"1",
name:"Swapnil",
email:"owner@agency.com",
role:"Owner" as const
},


{
id:"2",
name:"John Developer",
email:"john@agency.com",
role:"Developer" as const
},


{
id:"3",
name:"Sarah Manager",
email:"sarah@agency.com",
role:"Manager" as const
}



];



export default function MemberTable(){


return (

<div

className="
grid
md:grid-cols-2
xl:grid-cols-3
gap-6
"

>


{

members.map(member=>(


<MemberCard

key={member.id}

{...member}

/>


))


}


</div>


)

}