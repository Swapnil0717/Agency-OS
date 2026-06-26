"use client";


import {

LineChart,

Line,

XAxis,

YAxis,

Tooltip,

ResponsiveContainer

} from "recharts";



const data=[

{
month:"Jan",
revenue:4000
},

{
month:"Feb",
revenue:7000
},

{
month:"Mar",
revenue:6000
},

{
month:"Apr",
revenue:12000
},

{
month:"May",
revenue:15000
}

];



export default function RevenueChart(){


return (

<div

className="
rounded-2xl
border
bg-white
p-6
"

>


<h3

className="
font-semibold
"

>

Revenue Overview

</h3>



<div

className="
mt-6
h-72
"

>


<ResponsiveContainer width="100%" height="100%">


<LineChart data={data}>


<XAxis dataKey="month"/>


<YAxis/>


<Tooltip/>


<Line

type="monotone"

dataKey="revenue"

strokeWidth={3}

/>


</LineChart>


</ResponsiveContainer>



</div>



</div>


);


}