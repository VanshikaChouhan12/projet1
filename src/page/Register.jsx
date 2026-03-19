import { Button } from "../customcomponent/Button";
import { Input } from "../customcomponent/Input";
import { useState } from "react";
export const Register = () => {
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");
    const[confirmPassword, setConfirmPassword] = useState("");
    const handleRegister = () => {
        if(username==="" || password==="" || confirmPassword==="")
        {
            alert("enter all fields please")
        }
        else if(password.length<6)
        {
            alert("password must be at least 6 characters long")
        }
        else if(password!==confirmPassword)
        {
            alert("passwords do not match")
        }
        else{
            alert("registration successful")
        }}
    return (
        <div className="flex flex-col items-center gap-4 bg-gray-100 h-[100%] w-[30%] rounded-lg p-8">
            <h1 className="text-[50px] font-bold">Register</h1>
            <Input placeholder="Username" onChange={(e) => setUsername(e.target.value)} type="text"/>
            <Input placeholder="Password" onChange={(e) => setPassword(e.target.value)} type="password"/>
            <Input placeholder="Confirm Password" onChange={(e) => setConfirmPassword(e.target.value)} type="password"/>
            <Button onClick={() => {handleRegister()}} children="Register" />
        </div>
    );
}