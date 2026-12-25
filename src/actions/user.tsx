export type User = {
    id: string;
    userName: string;
    isBlocked: boolean;
};

export async function getAllUsers() : Promise<User[]> {

    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/User/', {
        method: "GET",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    const allUsersJSON = await response.json();

    return allUsersJSON;
}

export async function blockUser(id: string) {

    const allUsers = await getAllUsers();

    allUsers.forEach((user: any) => {
        if(user.id == id && user.isBlocked == false){
            user.isBlocked = true;
        }
    });

    
    const token = localStorage.getItem("token");

    const response = await fetch('http://localhost:5222/api/User/block/' + id, {
        method: "PUT",
        headers: {
            'Authorization': 'Bearer ' + token,
            'Content-type': 'application/json'
        }
    })

    if(response.ok){
        alert("User is blocked.");
        window.location.reload();
    }
    else{
        const responseText = await response.text();
        alert(responseText);
    }
}