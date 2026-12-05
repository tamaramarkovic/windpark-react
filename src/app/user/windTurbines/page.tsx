'use client'

import { useEffect, useMemo, useState } from 'react';
import './page.css';
import { getAllWindTurbines, getAllWindTurbinesByUserId } from '@/actions/windTurbine';
import { redirect, RedirectType } from 'next/navigation';
import dynamic from 'next/dynamic';
import L from 'leaflet';

export default function WindTurbines(){

    const [ windTurbines, setWindTurbines ] = useState<any | null>(null);
    const [ loading, setLoading ] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userAddition = localStorage.getItem("userAddition");

        if(token){
            if(userAddition){
                const userAdditionParse = JSON.parse(userAddition);
                const role = userAdditionParse.role;

                if(role === "Admin"){
                    (async() => {
                        setWindTurbines(await getAllWindTurbines());
                        setLoading(false);
                    })()
                }
                else{
                    (async () => {
                        setWindTurbines(await getAllWindTurbinesByUserId());
                        setLoading(false);
                    })()
                }
            }
        }
        else{
            redirect("/user/login", RedirectType.push);
        }
    }, [])

    const Map = useMemo(() => dynamic(
        () => import('../../../components/geographyMap/GeographyMap'),
        {
            ssr: false
        }
    ), [])

    if(!loading){
        return(
            <>
            <div className="wind-turbines-wrapper">
                <div className="wind-turbines-table shadow-lg">
                    <h2 className="wind-turbines-title mt-3">Here you can see all your wind turbines.</h2>
                    <div className="overflow-x-auto rounded-box border border-base-content/5 bg-base-100">
                        <table className="table">
                            <thead>
                                <tr>
                                    <th>Installed power</th>
                                    <th>Position X</th>
                                    <th>Position Y</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                            { windTurbines.map((windTurbine: any) =>
                                    <tr key={windTurbine.id}>
                                        <td>{windTurbine.installedPower}</td>
                                        <td>{windTurbine.positionX}</td>
                                        <td>{windTurbine.positionY}</td>
                                        <td>
                                            <div className='d-flex justify-content-between align-items-center'>
                                                <button onClick={() => redirect(`/user/powerSpeedChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary me-2">power-speed</button>
                                                <button onClick={() => redirect(`/user/powerPriceProfitChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary">power-price-profit</button>
                                            </div>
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