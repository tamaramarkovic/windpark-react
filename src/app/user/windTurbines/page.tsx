'use client'

import { useEffect, useMemo, useState } from 'react';
import './page.css';
import { getAllWindTurbines, getAllWindTurbinesByUserId } from '@/actions/windTurbine';
import { redirect, RedirectType } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

const markerIcon = L.icon({
    iconUrl: '/wind-turbine.png',
    popupAnchor: [16, 0]
})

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

    const markers = useMemo(() => windTurbines?.map((windTurbine: any) =>
        <Marker position={[windTurbine.positionX, windTurbine.positionY]} icon={markerIcon} key={windTurbine.id}>
            <Popup>
                <div className='d-flex justify-content-between align-items-center'>
                    <button onClick={() => redirect(`/user/powerSpeedChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary me-2">power-speed</button>
                    <button onClick={() => redirect(`/user/powerPriceProfitChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary">power-price-profit</button>
                </div>
            </Popup>
        </Marker>
    ), [windTurbines])

    if(!loading){
        return(
            <Map position={[44, 21]} zoom={6.75} markers={markers}></Map>
        );
    }
    else{
        return (<></>)
    }
}