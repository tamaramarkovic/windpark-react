import { WindSettingsError, WindSettingsValidate } from "@/validations/windSettings";

export async function windSettings(formError: WindSettingsError, formData: FormData) {

    const token = localStorage.getItem("token");
    
    const validation = WindSettingsValidate.safeParse({
        min: parseInt(formData.get('min')?.toString()!),
        full: parseInt(formData.get('full')?.toString()!),
        max: parseInt(formData.get('max')?.toString()!)
    })

    if(!validation.success){
        return{
            errors: validation.error.flatten().fieldErrors,
        }
    }

    const response = await fetch('http://localhost:5222/api/WindSpeedSettings/', {
        method: "PUT",
        body: JSON.stringify({
            min: formData.get('min'),
            full: formData.get('full'),
            max: formData.get('max')
        }),
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        alert("Successfully updated.");
    }
    else{
        const responseText = await response.text();
        alert(responseText);
    }
}

export async function getAllWindSpeeds() {
    
    const token = localStorage.getItem("token");

    const allWindSpeeds = await fetch('http://localhost:5222/api/WindSpeedSettings/', {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    const allWindSpeedsJSON = allWindSpeeds.json();

    return allWindSpeedsJSON;
}