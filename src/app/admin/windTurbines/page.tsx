'use client'

import { useEffect, useState } from 'react';
import './page.css';
import { getAllWindTurbines } from '@/actions/windTurbine';
import { redirect } from 'next/navigation';

export default function WindTurbines(){

    const [ windTurbines, setWindTurbines ] = useState<any | null>(null);
    const [ loading, setLoading ] = useState(true);
    const [ userRole, setUserRole ] = useState(null);

    useEffect(() => {
        const userAddition = localStorage.getItem("userAddition");
        
        if(userAddition){
            const userAdditionParse = JSON.parse(userAddition);
            const role = userAdditionParse.role;

            if(role === "Admin"){
                (async() => {
                    setWindTurbines(await getAllWindTurbines());
                    setLoading(false);
                })()
            }

            setUserRole(role);
        }
        else{
            redirect("/user/login");
        }

    }, [])

    if(!loading && userRole == "Admin"){
        return(
            <>
            <div className="wind-turbines-wrapper">
                    <div className="wind-turbines-table shadow-lg">                   
                        <h2 className="wind-turbines-title">Here you can see all wind turbines.</h2>
                        <div className="table-scroll">
                            <table className="table table-hover table-bordered">
                                <thead>
                                    <tr>
                                        <th>Installed power</th>
                                        <th>Position X</th>
                                        <th>Position Y</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    { windTurbines.map((windTurbine: any) =>
                                        <tr key={windTurbine.id}>
                                            <td>{windTurbine.installedPower}</td>
                                            <td>{windTurbine.positionX}</td>
                                            <td>{windTurbine.positionY}</td>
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