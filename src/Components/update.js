import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FormDataUpdate } from "../Api/Action";
function Update() {
  const location = useLocation();
  const Navigate = useNavigate();
  const dispatch = useDispatch();
  const [Loading, setLoading] = useState(false);

  const { id, Name, Email } = location.state;//id,name,email data comeing from get.js using useLocation
 

  const [name, setName] = useState(Name);
  const [email, setEmail] = useState(Email);

  const handleUpdate = (e) => {
    console.log("id",id)
    e.preventDefault();
    setLoading(true);
    const Payload = { Name:name, Email:email };
    dispatch(
      FormDataUpdate(
        Payload,
          id,
          (res) => {
            setLoading(false);
            Navigate("/Get");
          },
          (err) => {
            setLoading(false);
            console.error(err);
          }
        
      )
    );
  };
  

  return (
    <>
      <form style={{ padding: "100px" }}>
        <h1>Update Form</h1>
        <div class="mb-3">
          <label class="form-label">Name</label>
          <input
            type="text"
            class="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div class="mb-3">
          <label class="form-label">Email address</label>
          <input
            type="email"
            class="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button type="submit" class="btn btn-primary" onClick={handleUpdate}>
          {Loading ? "updating...." : "update"}
        </button>
      </form>
    </>
  );
}

export default Update;
