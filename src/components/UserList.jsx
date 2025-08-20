import React, { useEffect } from "react";
import Search from "./Search";
import UserListTable from "./UserListTable";


const UserList = () => {
  useEffect(() => {
    console.log("UserList mounted");
  }, []);

  return (
    <section
      className="card users-container"
      style={{ padding: 16, background: "#fff" }}
    >
      <h2 style={{ margin: 0, color: "#111" }}>
        DEBUG: UserList mounted — visible area
      </h2>
      <UserListTable />

      <Search />
    </section>
  );
};

export default UserList;