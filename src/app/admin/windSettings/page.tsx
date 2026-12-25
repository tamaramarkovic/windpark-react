'use client'

import { getAllWindSpeeds, windSettings } from "@/actions/windSettings";
import { useActionState, useEffect, useState } from "react";
import './page.css';
import { useProtectedFetch } from "@/middleware/useProtectedFetch";

export default function WindSettings(){

    const [ state, action] = useActionState(windSettings, undefined);
    const [ windSpeeds, setWindSpeeds ] = useState<any | null>({min: 10, full: 20, max: 30});
    const { data } = useProtectedFetch(getAllWindSpeeds, "Admin");

    useEffect(() => {
        if (data) setWindSpeeds(data);
    }, [data]);

    return(
        <>
        <div className="wind-settings-form-wrapper">
                <h2 className="wind-settings-title">Here you can update wind speed.</h2>
                <form action={action} className="wind-settings-form shadow-lg">
                    <div className="mb-3">
                        <label className="input">
                            <span className="label">Min speed - m/s</span>
                            <input type="number" placeholder="username" id="min" name="min" min={2} max={100}
                                required value={windSpeeds?.min ?? ""} onChange={(e) => setWindSpeeds((prev: any) => ({
                                ...prev,
                                min: e.target.value
                                }))}>
                            </input>
                        </label>
                    </div>
                    {state?.errors?.min && <p className="text-danger">{state.errors.min}</p>}
                    <div className="mb-3">
                        <label className="input">
                        <span className="label">Full speed - m/s</span>
                            <input id="full" name="full" min={5} max={100} type="number"
                                    required value={windSpeeds?.full ?? ""} onChange={(e) => setWindSpeeds((prev: any) => ({
                                ...prev,
                                full: e.target.value
                            }))}>
                            </input>
                        </label>
                    </div>
                    {state?.errors?.full && <p className="text-danger">{state.errors.full}</p>}
                    <div className="mb-3">
                        <label className="input">
                        <span className="label">Max speed - m/s</span>
                            <input id="max" name="max" className="form-control" min={10} max={100} type="number"
                                    required value={windSpeeds?.max ?? ""} onChange={(e) => setWindSpeeds((prev: any) => ({
                                        ...prev,
                                        max: e.target.value
                                    }))}>

                            </input>
                        </label>
                    </div>
                    {state?.errors?.max && <p className="text-danger">{state.errors.max}</p>}
                    <button className="btn btn-active btn-primary" type="submit">Update</button>
                </form>
            </div>
        </>
    );
}