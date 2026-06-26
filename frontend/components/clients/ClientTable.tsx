import ClientCard from "./ClientCard";


const clients=[

{
id:"1",
name:"John Smith",
company:"Pixel Studio",
email:"john@email.com",
projects:4,
status:"Active"
},


{
id:"2",
name:"Sarah Lee",
company:"Creative Labs",
email:"sarah@email.com",
projects:2,
status:"Active"
},


{
id:"3",
name:"David Kim",
company:"Nova Agency",
email:"david@email.com",
projects:6,
status:"Pending"
}


];



export default function ClientTable(){


return (

<div

className="
grid
sm:grid-cols-2
xl:grid-cols-3
gap-6
"

>


{

clients.map(client=>(


<ClientCard

key={client.id}

{...client}

/>


))

}


</div>


)

}