import React from 'react'
import Pictures from "../Images/Pictures.png";
import { useNavigate } from 'react-router-dom';
import { Button, TextField } from '@mui/material';


function Payment() {

    const userData = JSON.parse(localStorage.getItem("userData"));
    // console.log(userData);   // ------------
    const nav = useNavigate();
    if (!userData) {
        console.log("User not Authenticated");
        nav("/");
    }


    return (
        <div className={"payment-container"}>

            <div className="payment-box">
                {/* <p className="login-text">Login to your Account</p> */}
                <TextField
                    // onChange={changeHandler}
                    // id="standard-basic"
                    label="UPI Transaction Number/UTR"
                    type="number"
                    variant="outlined"
                    color="secondary"
                    // name="name"
                    // name="number"
                    size="small"
                    onKeyDown={(event) => {
                        if (event.code === "Enter") {
                            // console.log(event);
                            // loginHandler();
                        }
                    }}
                />
                <TextField
                    // onChange={changeHandler}
                    // id="outlined-password-input"
                    label="Amount (INR-Rs.)"
                    type="number"
                    // autoComplete="current-password"
                    color="secondary"
                    // name="password"
                    size="small"
                    onKeyDown={(event) => {
                        if (event.code === "Enter") {
                            // console.log(event);
                            // loginHandler();
                        }
                    }}
                />
                <Button
                    variant="outlined"
                    color="Primary"
                    size="small"
                    // onClick={loginHandler}
                // isLoading
                >
                    PAY
                </Button>
                {/* <p>
                    Don't have an Account ?{" "}
                    <span
                        className="hyper"
                        onClick={() => {
                            setShowLogin(false);
                        }}
                    >
                        Sign Up
                    </span>
                </p> */}
                {/* {logInStatus ? (
                    <ToasterLoginSuccess key={logInStatus.key} message={logInStatus.msg} />
                ) : null}
                {loginStatusInvalid ? (
                    <ToasterLoginInvalid key={loginStatusInvalid.key} message={loginStatusInvalid.msg} />
                ) : null} */}
            </div>

            <img src={Pictures} alt="" style={{ height: "13rem", width: "12rem", borderRadius: "10px" }} />

            <b>Hi , {userData.data.name} 👋</b>
            <p>View and Payment Gateway Integration directly</p>
        </div>
    );
}

export default Payment;







// KK

// Kk@12345






