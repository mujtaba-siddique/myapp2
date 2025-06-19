import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { FormData } from '../Api/Action'

function Post() {
    const [Name, setName] = useState("")
    const [Email, setEmail] = useState("")
    const [Loading, setLoading] = useState(false)
    const Nav = useNavigate()
    const dispatch = useDispatch()

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true)
        const Paylod = {
             Name,
             Email
        }
        dispatch(
            FormData(
                Paylod,
                (res) => {
                    setLoading(false);
                    Nav("/Get")
                },
                (err) => {
                    setLoading(false);
                    console.error(err);
                }

            )

        )
    }
    return (
        <>
            <form style={{ padding: "100px" }}>
                <h1>Post Form</h1>
                <div class="mb-3">
                    <label class="form-label">Name</label>
                    <input type="text" class="form-control" onChange={(e) => setName(e.target.value)} />
                </div>
                <div class="mb-3">
                    <label class="form-label">Email address</label>
                    <input type="email" class="form-control" onChange={(e) => setEmail(e.target.value)} />
                </div>

                <button type="submit" class="btn btn-primary" onClick={handleSubmit} >{Loading ? "Submiting...." : "Submit"}</button>
            </form>
        </>
    )
}

export default Post