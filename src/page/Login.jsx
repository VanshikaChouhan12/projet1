import { Button } from "../customcomponent/Button";
import { Input } from "../customcomponent/Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const handleLogin = () => {
        if(username==="" || password==="")
        {
            alert("enter both fields please")
        }
        else if(password.length<6)
        {
            alert("password must be at least 6 characters long")
        }
            else{
                alert("login successful")
            }
    }
    return(
        <div className="flex flex-col items-center  gap-4 bg-gray-100 h-[100%] w-[30%] rounded-lg p-8">
            <h1 className="text-[50px] font-bold">Login</h1>
            <Input placeholder="Username" onChange={(e) => setUsername(e.target.value)} type="text"/>
            <Input placeholder="Password" onChange={(e) => setPassword(e.target.value)} type="password"/>

            <Button onClick={() => {handleLogin(); navigate("/register")}} children="Login" />
        </div>
    )
}