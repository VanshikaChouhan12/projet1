import { useState } from "react";
import { Button } from "./Button";
export const Sidebar = () => {
    const [open, setOpen] = useState(false);
    const arr= [
        {
            name:"Home",
            val:"123",},
        {
            name:"Profile",
            val:"567",},
        {
            name:"Settings",
            val:"890",},
        ]
       
    return(
        <div className="absolute top-0 left-0">

            <Button onClick={()=>setOpen(!open)} children="Toggle Sidebar" className="bg-blue-500 text-white" />
            {open && (
                arr.map((item,i) => (
                    <div key={i}>
                        <p>{item.name}</p>
                        <p>{item.val}</p>
                    </div>
                ))
            )}
        </div>
    )}
    