'use client'

import { getAllWindSpeeds, windSettings } from "@/actions/windSettings";
import { useActionState, useEffect, useState } from "react";
import './page.css';
import { redirect } from "next/navigation";

export default function WindSettings(){

    const [ state, action] = useActionState(windSettings, undefined);
    const [ windSpeeds, setWindSpeeds ] = useState<any | null>({min: 10, full: 20, max: 30});
    const [ loading, setLoading ] = useState(true);
    const [ userRole, setUserRole ] = useState(null);

    useEffect(() => {

        const userAddition = localStorage.getItem("userAddition");
        if(userAddition){
            const userAdditionParse = JSON.parse(userAddition);
            const role = userAdditionParse.role;

            if(role === "Admin"){
                (async () => {
                    setWindSpeeds(await getAllWindSpeeds());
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
            <div className="wind-settings-form-wrapper">
                    <form action={action} className="wind-settings-form shadow-lg">
                        <h2 className="wind-settings-title">Here you can update wind speed.</h2>
                        <div className="mb-3">
                            <label className="form-label">Min speed - m/s</label>
                            <input id="min" name="min" className="form-control" min={1} max={100} type="number"
                                    required value={windSpeeds?.min} onChange={(e) => {setWindSpeeds({
                                        min: e.target.value,
                                        full: windSpeeds.full,
                                        max: windSpeeds.max
                                    })}}></input>
                        </div>
                        {state?.errors?.min && <p className="text-danger">{state.errors.min}</p>}
                        <div className="mb-3">
                            <label className="form-label">Full speed - m/s</label>
                            <input id="full" name="full" className="form-control" min={1} max={100} type="number"
                                    required value={windSpeeds?.full} onChange={(e) => {setWindSpeeds({
                                        min: windSpeeds.min,
                                        full: e.target.value,
                                        max: windSpeeds.max
                                    })}}></input>
                        </div>
                        {state?.errors?.full && <p className="text-danger">{state.errors.full}</p>}
                        <div className="mb-3">
                            <label className="form-label">Max speed - m/s</label>
                            <input id="max" name="max" className="form-control" min={1} max={100} type="number"
                                    required value={windSpeeds?.max} onChange={(e) => {setWindSpeeds({
                                        min: windSpeeds.min,
                                        full: windSpeeds.full,
                                        max: e.target.value
                                    })}}></input>
                        </div>
                        {state?.errors?.max && <p className="text-danger">{state.errors.max}</p>}
                        <button className="btn btn-outline-success" type="submit">Update</button>
                    </form>
                </div>
            </>
        );
    }
    else{
        return (<></>)
    }
}