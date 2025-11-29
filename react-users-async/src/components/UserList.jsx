import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/usersSlice";
import "./users.css";

export default function UserList() {
  const dispatch = useDispatch();
  const { list, status, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className="container">
      <h2>Total users: {list ? list.length : 0}</h2>

      <button className="btn" onClick={() => dispatch(fetchUsers())}>
        Reload Users
      </button>

      {status === "loading" && <p className="loading">Loading Users...</p>}
      {status === "failed" && <p className="error">{error}</p>}

      <ul className="user-list">
        {Array.isArray(list) &&
          list.map((user) => (
            <li key={user.id} className="user-card">
              <h3>{user.name}</h3>
              <p>Email: {user.email}</p>
            </li>
          ))}
      </ul>
    </div>
  );
}
