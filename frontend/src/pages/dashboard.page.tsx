import React, { FC, useState, useEffect } from "react";

import { RouteComponentProps } from "@reach/router";
import { IUserProps } from "../dtos/user.dto";
import { UserCard } from "../components/users/user-card";
import { CircularProgress } from "@mui/material";

import { BackendClient } from "../clients/backend.client";

const backendClient = new BackendClient();

export const DashboardPage: FC<RouteComponentProps> = () => {
  const [users, setUsers] = useState<IUserProps[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [pageCount, setPageCount] = useState<number>(1);

  useEffect(() => {
    const fetchData = async () => {
      const result = await backendClient.getAllUsers(searchTerm, pageCount);
      setUsers(result.data);
      setLoading(false);
      
    };

    fetchData();
  }, [searchTerm,  pageCount]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchTerm(e.target.value);
 
  }

  return (
    <div style={{ paddingTop: "30px" }}>
      <input  type="text" placeholder="Search" onChange={handleChange} />
      <span>page: {pageCount}</span>
      <button onClick={() => setPageCount(pageCount + 1)}>Next</button>
      <button onClick={() => setPageCount(pageCount - 1)}>Back</button>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "100vh",
            }}
          >
            <CircularProgress size="60px" />
          </div>
        ) : (
          <div>
            {users.length
              ? users.map((user) => {
                  return <UserCard key={user.id} {...user} />;
                })
              : null}
          </div>
        )}
      </div>
    </div>
  );
};
