import React, { useContext, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion';
import logo from "../Images/live-chat_512px.png";
import { IconButton } from '@mui/material';
import RefreshIcon from "@mui/icons-material/Refresh";
import { myContext } from './MainContainer';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import SearchIcon from "@mui/icons-material/Search";



function Users() {

  const { refresh, setRefresh } = useContext(myContext);

  const [users, setUsers] = useState([]);
  const userData = JSON.parse(localStorage.getItem("userData"));
  // console.log("Data from LocalStorage : ", userData);
  const nav = useNavigate();


  if (!userData) {
    console.log("User not Authenticated");
    nav(-1);
  }


  useEffect(() => {
    console.log("Users refreshed");  // ------------
    const config = {
      headers: {
        Authorization: `Bearer ${userData?.data?.token}`,
      },
    };
    // axios.get("https://live-chat-server-security.onrender.com/user/fetchUsers", config).then((data) => {
    axios.get("http://localhost:8082/user/fetchUsers", config).then((data) => {
      console.log("UData refreshed in Users panel ");  // -----------
      setUsers(data.data);
      // setRefresh(!refresh);
    });
  }, [refresh, userData?.data?.token]);


  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0 }}
        transition={{
          duration: "0.3",
        }}
        className="list-container">
        <div className={"ug-header"}>
          <img src={logo} alt="" style={{ height: "2rem", width: "2rem", marginLeft: "10px" }} />
          <p className={"ug-title"}>
            Available Users
          </p>
          <IconButton
            className={"icon"}
            onClick={() => {
              setRefresh(!refresh);
            }}>
            <RefreshIcon />
          </IconButton>
        </div>

        <div className={"sb-search"}>
          <IconButton className={"icon"}>
            <SearchIcon />
          </IconButton>
          <input
            placeholder="Search"
            className={"search-box"}
          />
        </div>

        <div className="ug-list">
          {users.map((user, index) => {
            return (
              <motion.div
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className={"list-tem"}
                key={index}
                // onClick={() => {
                //   console.log("Creating chat with ", user.name);
                //   const config = {
                //     headers: {
                //       Authorization: `Bearer ${userData.data.token}`,
                //     },
                //   };
                //   axios.post()
                // }}
                >
                  <p className={"con-icon"}>T</p>
                  <p className={"con-title"}>
                    {user.name}
                  </p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

export default Users;











