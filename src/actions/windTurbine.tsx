import { WindTurbineError, WindTurbineValidate } from "@/validations/windTurbine";
import { redirect } from "next/navigation";

export async function getAllWindTurbines() {

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/WindTurbine/', {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    const allWindTurbinesJSON = await response.json();

    return allWindTurbinesJSON;
}

export async function getAllWindTurbinesByUserId() {

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/WindTurbine/windTurbines', {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    const allWindTurbinesByUserIdJSON = await response.json();

    return allWindTurbinesByUserIdJSON;
}

export async function addWindTurbine(installedPower: number, positionX: number, positionY: number) {
    const validation = WindTurbineValidate.safeParse({
        installedPower: installedPower,
        positionX: positionX,
        positionY: positionY
    })

    if(!validation.success){
        return{
            errors: validation.error.flatten().fieldErrors,
        }
    }

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/WindTurbine/', {
        method: "POST",
        body: JSON.stringify({
            installedPower: installedPower,
            positionX: positionX,
            positionY: positionY
        }),
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        alert('Wind turbine is successfully added.');
        redirect("/user/windTurbines");
    }
    else{
        const responseText = await response.text();
        alert(responseText);
    }
}

export async function dailyPowerAndSpeedReport(turbineId: string) {

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/WindTurbine/report/' + turbineId, {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        const reportJSON = await response.json();
        return reportJSON;
    }
    else{
        const responseText = await response.text();
        alert(responseText);

        throw new Error(responseText);
    }
}

export async function dailyPowerAndPriceAndProfitReport(turbineId: string) {

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/WindTurbine/profitReport/' + turbineId, {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        const reportJSON = await response.json();
        return reportJSON;
    }
    else{
        const responseText = await response.text();
        alert(responseText);

        throw new Error(responseText);
    }
}