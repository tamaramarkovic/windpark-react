'use client'

import { useEffect, useMemo, useState } from 'react';
import './page.css';
import { getAllWindTurbines, getAllWindTurbinesByUserId } from '@/actions/windTurbine';
import { redirect, RedirectType } from 'next/navigation';
import dynamic from 'next/dynamic';

const Map = dynamic(
    () => import('../../../components/geographyMap/GeographyMap'),
    {
        ssr: false
    }
)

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

    if(!loading){
        return(
            <Map position={[44, 21]} zoom={6.75} windTurbines={windTurbines}></Map>
        );
    }
    else{
        return (<></>)
    }
}