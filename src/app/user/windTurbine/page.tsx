'use client'

import { useActionState, useEffect, useMemo, useState } from 'react';
import './page.css';
import { redirect, RedirectType } from 'next/navigation';
import { addWindTurbine } from '@/actions/windTurbine';
import dynamic from 'next/dynamic';
import { LeafletMouseEvent } from 'leaflet';

export default function WindTurbine(){

    const [ loading, setLoading ] = useState(true);
    const [ pickPlace, setPickPlace ] = useState(false);
    const [ installedPower, setInstalledPower ] = useState(1);

    useEffect(() => {
        const token = localStorage.getItem("token");

        if(token){
            setLoading(false);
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

    const PickPlace = function (){
        if(installedPower){
            setPickPlace(true);
        }
        else{
            alert('Installed power value cannot be empty.');
        }
    }

    const PutTurbine = async function (e: LeafletMouseEvent){
        await addWindTurbine(installedPower, e.latlng.lat, e.latlng.lng);
    }

    if(!loading){
        return (
            <>
            <div className="wind-turbine-form-wrapper shadow-lg">
                { pickPlace ?
                    <>
                        <Map position={[44.81, 20.46]} zoom={7.5} handleClick={PutTurbine} className="pick-place-map"></Map>
                    </>
                    :
                    <>
                    <h2 className="wind-turbine-title">Here you can set installed power from turbine, then place turbine in map.</h2>
                    <form className="wind-turbine-form shadow-lg">
                        <div className="mb-3">
                            <label className="input">
                                <span className="label">Installed power - MW</span>
                                <input type="number" placeholder="username" id="installedPower" name="installedPower" min={1}
                                value={installedPower}
                                    onChange={(e) => {
                                        if(!isNaN(+e.target.value)){
                                            setInstalledPower(parseInt(e.target.value))
                                        }
                                    }}
                                ></input>
                            </label>
                        </div>
                        <button onClick={() => PickPlace()} className="btn btn-active btn-primary" type="button">Pick place</button>
                    
                    </form>
                    </>
                }
            </div>
            </>
            );
    }
    else{
        return (<></>)
    }
}