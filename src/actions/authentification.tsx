import { LoginValidate, LoginError } from "@/validations/login";
import { RegisterError, RegisterValidate } from "@/validations/register";
import { redirect } from "next/navigation";

export async function login(formError: LoginError, formData: FormData) {
    const validation = LoginValidate.safeParse({
        username: formData.get('username'),
        password: formData.get('password')
    })

    if(!validation.success){
        return{
            errors: validation.error.flatten().fieldErrors,
        }
    }

    const response = await fetch('http://localhost:5222/api/User/login', {
        method: "POST",
        body: JSON.stringify({
            username: formData.get('username'),
            password: formData.get('password')
        }),
        headers: {
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        const responseText = await response.text();

        localStorage.setItem("userAddition", JSON.stringify(parseJwt(responseText)));

        localStorage.setItem("token", responseText);

        if(responseText){
            window.location.reload();
        }
    }
    else{
        const responseText = await response.text();
        alert(responseText);
    }
}

function parseJwt(token: string){
    if(!token){
        return;
    }
    
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace('-', '+').replace('_', '/');

    return JSON.parse(window.atob(base64));
}

export async function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("userAddition");
    
    window.location.reload();
}

export async function register(formError: RegisterError, formData: FormData) {
    const validation = RegisterValidate.safeParse({
        username: formData.get('username'),
        password: formData.get('password'),
        confirmPassword: formData.get('confirmPassword')
    })

    if(!validation.success){
        return{
            errors: validation.error.flatten().fieldErrors,
        }
    }

    const response = await fetch('http://localhost:5222/api/User/register', {
        method: "POST",
        body: JSON.stringify({
            username: formData.get('username'),
            password: formData.get('password'),
            confirmPassword: formData.get('confirmPassword')
        }),
        headers: {
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        alert('You are registered. You will be redirected to Login page.');
        redirect("/user/login");
    }
    else{
        const responseText = await response.text();
        alert(responseText);
    }
}