'use client'

import { useEffect, useState } from 'react';
import './page.css';
import { blockUser, getAllUsers } from '@/actions/user';
import { redirect } from 'next/navigation';

export default function Users(){

    const [ users, setUsers ] = useState<any | null>(null);
    const [ loading, setLoading ] = useState(true);
    const [ userRole, setUserRole ] = useState(null);

    useEffect(() => {
        const userAddition = localStorage.getItem("userAddition");

        if(userAddition){
            const userAdditionParse = JSON.parse(userAddition);
            const role = userAdditionParse.role;
            setUserRole(role);
        }
        else{
            redirect("/user/login");
        }

        (async () => {
            setUsers(await getAllUsers());
            setLoading(false);
        })()
    }, [])

    if(!loading && userRole == "Admin"){
        return(
            <>
            <div className="users-wrapper">
                <div className="users-table shadow-lg">
                    <h2 className="users-title mt-3">Here you can see all users and block them.</h2>
                    <div className="table-scroll">
                        <table className="table table-hover table-bordered">
                            <thead>
                                <tr>
                                    <th>Username</th>
                                    <th>Block this user</th>
                                </tr>
                            </thead>
                            <tbody>
                                { users.map((user: any) =>
                                    <tr key={user.id}>
                                        <td>{user.userName}</td>
                                        <td>
                                            { user.isBlocked ?
                                                <>
                                                    <p>Is blocked.</p>
                                                </>
                                                :
                                                <button onClick={() => blockUser(user.id)} className="btn btn-outline-danger">Block</button>
                                            }
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
            </>);
    }
    else{
        return (<></>)
    }
}