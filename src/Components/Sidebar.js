import { AccountCircle, ExitToApp, Payment, PersonAdd, Search } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import React from 'react'
import { useNavigate } from 'react-router-dom';


function Sidebar() {
    const navigate = useNavigate();

    const userData = JSON.parse(localStorage.getItem("userData"));
    // console.log("Data from LocalStorage : ", userData);
    const nav = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        nav("/");
    }




    return (
        <div className="sidebar-container">
            <div className="sb-header" >
                <div className="other-icons">
                    <IconButton
                        onClick={() => {
                            nav("/app/welcome");
                        }}>
                        <AccountCircle className={"icon"} />
                    </IconButton>

                    <IconButton
                        onClick={() => {
                            navigate("users");
                        }}>
                        <PersonAdd className={"icon"} />
                    </IconButton>

                    <IconButton
                    onClick={() => {
                        nav("/app/payment");
                    }}>
                        <Payment className={"icon"} />
                    </IconButton>




                    <IconButton
                        onClick={() => {
                            localStorage.removeItem("userData");
                            navigate("/");
                        }}>
                        <ExitToApp className={"icon"} />
                    </IconButton>
                </div>
            </div>

            <div className="sb-search" >
                <IconButton className={"icon"} >
                    <Search />
                </IconButton>
                <input
                    placeholder="Search"
                    className={"search-box"}
                />
            </div>

            <div className="sb-conversations" >

            </div>
        </div>
    )
}

export default Sidebar;










