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
                <h2 className="login-title">Here you can login.</h2>
                <form action={action} className="login-form shadow-lg">
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Username</span>
                            <input type="text" placeholder="username" id="username" name="username"></input>
                        </label>
                        {state?.errors?.username && <p className="text-danger">{state.errors.username}</p>}
                    </div>
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Password</span>
                            <input type="password" placeholder="username" id="password" name="password"></input>
                        </label>
                        {state?.errors?.password && <p className="text-danger">{state.errors.password}</p>}
                        {state?.message && <p className="text-danger">{state.message}</p>}
                    </div>
                    <button className="btn btn-active btn-primary" type="submit">Login</button>
                </form>
            </div>
            </>
        )
    }
    else{
        return (<></>)
    }
}