'use client'

import { useActionState, useEffect, useState } from 'react';
import './page.css';
import { register } from '@/actions/authentification';
import { redirect, RedirectType } from 'next/navigation';

export default function Register(){
    const [ state, action] = useActionState(register, undefined);
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(token){
            redirect("/", RedirectType.push);
        }
        else{
            setLoading(false);
        }
    }, [])

    if(!loading){
        return (
            <>
            <div className="register-form-wrapper">
                <form action={action} className="register-form shadow-lg">
                    <h2 className="register-title">Here you can register.</h2>
                    <div className="mb-3">
                        <label className="form-label">Username</label>
                        <input id="username" name="username" className="form-control" type="text" placeholder="username"></input>
                    </div>
                    {state?.errors?.username && <p className="text-danger">{state.errors.username}</p>}
                    <div className="mb-3">
                        <label className="form-label">Password</label>
                        <input id="password" name="password" className="form-control" type="password" placeholder="password"></input>
                    </div>
                    {state?.errors?.password && <p className="text-danger">{state.errors.password}</p>}
                    <div className="mb-3">
                        <label className="form-label">Confirm password</label>
                        <input id="confirmPassword" name="confirmPassword" className="form-control" type="password" placeholder="confirm password"></input>
                    </div>
                    {state?.errors?.confirmPassword && <p className="text-danger">{state.errors.confirmPassword}</p>}
                    <button className="btn btn-outline-success" type="submit">Register</button>
                </form>
            </div>
            </>
        );
    }
    else{
        return (<></>)
    }
}