import React from 'react'
import logo from "../Images/live-chat_512px.png";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';


function Welcome() {

    const userData = JSON.parse(localStorage.getItem("userData"));
    // console.log(userData);   // ------------
    const nav = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        nav("/");
    }



    return (
        <div className={"welcome-container"}>
            <motion.img
                drag
                whileTap={{ scale: 1.05, rotate: 360 }}
                src={logo}
                alt="Logo"
                className="welcome-logo"
            />
            <b>Hi , {userData.data.name} 👋</b>
            <p>View and text directly to people present in the chat Rooms.</p>
        </div>
    );
}

export default Welcome;







