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
                <h2 className="register-title">Here you can register.</h2>
                <form action={action} className="register-form shadow-lg">
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Username</span>
                            <input type="text" placeholder="username" id="username" name="username"></input>
                        </label>
                    </div>
                    {state?.errors?.username && <p className="text-danger">{state.errors.username}</p>}
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Password</span>
                            <input type="password" placeholder="password" id="password" name="password"></input>
                        </label>
                    </div>
                    {state?.errors?.password && <p className="text-danger">{state.errors.password}</p>}
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Confirm password</span>
                            <input id="confirmPassword" name="confirmPassword" type="password" placeholder="confirm password"></input>
                        </label>
                    </div>
                    {state?.errors?.confirmPassword && <p className="text-danger">{state.errors.confirmPassword}</p>}
                    <button className="btn btn-active btn-primary" type="submit">Register</button>
                </form>
            </div>
            </>
        );
    }
    else{
        return (<></>)
    }
}