import React, { useState } from 'react'
import logo from "../Images/live-chat_512px.png";
import { Backdrop, Button, CircularProgress, TextField } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
// import Toaster from './Toaster';  // ----------

import ToasterLoginSuccess from '../Toaster/ToasterLoginSuccess';
import ToasterLoginInvalid from '../Toaster/ToasterLoginInvalid';
import ToasterSigninSuccess from '../Toaster/ToasterSigninSuccess';
import ToasterSigninEmail from '../Toaster/ToasterSigninEmail';


function Login() {
    const [showlogin, setShowLogin] = useState(false);
    const [data, setData] = useState({ name: "", email: "", password: "" });
    const [loading, setLoading] = useState(false);

    const [logInStatus, setLogInStatus] = React.useState("");
    const [loginStatusInvalid, setLoginStatusInvalid] = React.useState("");

    const [signInStatus, setSignInStatus] = React.useState("");
    const [signInStatusEmail, setSignInStatusEmail] = React.useState("");



    const navigate = useNavigate();

    const changeHandler = (e) => {
        setData({ ...data, [e.target.name]: e.target.value });
    };



    const loginHandler = async (e) => {
        setLoading(true);
        console.log(data);   // ----------
        try {
            const config = {
                headers: {
                    "Content-type": "application/json",
                },
            };
            const response = await axios.post(
                "http://localhost:8082/user/login/",
                // "https://live-chat-server-security.onrender.com/user/login/",
                data,
                config
            );
            // console.log("Login : ", response);  // ------------
            setLogInStatus({ msg: "User has logged in successfully", key: Math.random() });
            setLoading(false);
            localStorage.setItem("userData", JSON.stringify(response));
            navigate("/app/welcome");
        } catch (error) {
            setLoginStatusInvalid({
                msg: "Invalid User name or Password",
                key: Math.random(),
            });
        }
        setLoading(false);
    };



    const signUpHandler = async (e) => {
        setLoading(true);
        try {
            const config = {
                headers: {
                    "Content-type": "application/json",
                },
            };

            const response = await axios.post(
                "http://localhost:8082/user/register/",
                // "https://live-chat-server-security.onrender.com/user/register/",
                data,
                config
            );
            console.log(response);   // -------------
            setSignInStatus({ msg: "User successfully registered ", key: Math.random() });
            navigate("/app/welcome");
            localStorage.setItem("userData", JSON.stringify(response));
            setLoading(false);
        } catch (error) {
            console.log(error);  // ----------
            setSignInStatusEmail({
                msg: "User already Exists name or email",
                key: Math.random(),
            });
        }
        
        // if (error.response.status === 406) {
        //     setSignInStatus({
        //         msg: "User Name already Taken, Please take another one",
        //         key: Math.random(),
        //     });
        // }
        // }
        setLoading(false);
    };

    return (
        <>
            <Backdrop
                sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
                open={loading} >
                <CircularProgress color="secondary" />
            </Backdrop>
            <div className="login-container">
                <div className="image-container">
                    <img src={logo} alt="logo" className="welcome-logo" />
                </div>
                {showlogin && (
                    <div className="login-box">
                        <p className="login-text">Login to your Account</p>
                        <TextField
                            onChange={changeHandler}
                            // id="standard-basic"
                            label="Enter User Name"
                            variant="outlined"
                            color="secondary"
                            name="name"
                            size="small"
                            onKeyDown={(event) => {
                                if (event.code === "Enter") {
                                    // console.log(event);
                                    loginHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            // id="outlined-password-input"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            color="secondary"
                            name="password"
                            size="small"
                            onKeyDown={(event) => {
                                if (event.code === "Enter") {
                                    // console.log(event);
                                    loginHandler();
                                }
                            }}
                        />
                        <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                            onClick={loginHandler}
                        // isLoading
                        >
                            Login
                        </Button>
                        <p>
                            Don't have an Account ?{" "}
                            <span
                                className="hyper"
                                onClick={() => {
                                    setShowLogin(false);
                                }}
                            >
                                Sign Up
                            </span>
                        </p>
                        {logInStatus ? (
                            <ToasterLoginSuccess key={logInStatus.key} message={logInStatus.msg} />
                        ) : null}
                        {loginStatusInvalid ? (
                            <ToasterLoginInvalid key={loginStatusInvalid.key} message={loginStatusInvalid.msg} />
                        ) : null}
                    </div>
                )}
                {!showlogin && (
                    <div className="login-box">
                        <p className="login-text">Create your Account</p>
                        <TextField
                            onChange={changeHandler}
                            // id="standard-basic"
                            label="Enter User Name"
                            variant="outlined"
                            color="secondary"
                            name="name"
                            helperText=""
                            size="small"
                            onKeyDown={(event) => {
                                if (event.code === "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            // id="standard-basic"
                            label="Enter Email Address"
                            variant="outlined"
                            color="secondary"
                            name="email"
                            size="small"
                            onKeyDown={(event) => {
                                if (event.code === "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <TextField
                            onChange={changeHandler}
                            // id="outlined-password-input"
                            label="Password"
                            type="password"
                            autoComplete="current-password"
                            color="secondary"
                            name="password"
                            size="small"
                            onKeyDown={(event) => {
                                if (event.code === "Enter") {
                                    // console.log(event);
                                    signUpHandler();
                                }
                            }}
                        />
                        <Button
                            variant="outlined"
                            color="secondary"
                            size="small"
                            onClick={signUpHandler}>
                            Sign Up
                        </Button>
                        <p>
                            Already have an Account ?{" "}
                            <span
                                className="hyper"
                                onClick={() => {
                                    setShowLogin(true);
                                }}
                            >
                                Log in
                            </span>
                        </p>
                        {signInStatus ? (
                            <ToasterSigninSuccess key={signInStatus.key} message={signInStatus.msg} />
                        ) : null}
                        {signInStatusEmail ? (
                            <ToasterSigninEmail key={signInStatusEmail.key} message={signInStatusEmail.msg} />
                        ) : null}
                    </div>
                )}
            </div>
        </>
    );
}

export default Login;



