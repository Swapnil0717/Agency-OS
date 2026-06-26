import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {

title:
"Agency OS - Complete Agency Management Platform",

description:
"Manage clients, projects, tasks, invoices, files and teams with one powerful agency workspace.",

keywords:[
"agency management",
"project management",
"client portal",
"invoice software"
]

};


export default function RootLayout({
children,
}:{
children:React.ReactNode
}){


return (

<html lang="en">

<body>

{children}

</body>

</html>

);

}