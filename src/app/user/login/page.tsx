'use client'

import './page.css';
import { login } from '@/actions/authentification';
import { useActionState, useEffect, useState } from 'react';
import { redirect } from 'next/navigation';

export default function Login(){
    const [ state, action] = useActionState(login, undefined);
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(token){
            redirect("/");
        }
        else{
            setLoading(false);
        }
    }, [])

    if(!loading){
        return(
            <>
            <div className="login-form-wrapper">
                <form action={action} className="login-form shadow-lg">
                    <h2 className="login-title">Here you can login.</h2>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input className="form-control" id="username" name="username" placeholder="username" type="text"></input>                  
                        {state?.errors?.username && <p className="text-danger">{state.errors.username}</p>}
                    </div>
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input className="form-control" id="password" name="password" placeholder="password" type="password"></input>
                        {state?.errors?.password && <p className="text-danger">{state.errors.password}</p>}
                        {state?.message && <p className="text-danger">{state.message}</p>}
                    </div>
                    <button className="btn btn-outline-primary" type="submit">Login</button>
                </form>
            </div>
            </>
        )
    }
    else{
        return (<></>)
    }
}