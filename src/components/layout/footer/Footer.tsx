"use client"

import { useEffect, useState } from 'react';
import './Footer.css'
import { logout } from '@/actions/authentification';

export default function Footer(){

    const [ userRole, setUserRole ] = useState(null);

    useEffect(() => {
      const userAddition = localStorage.getItem("userAddition");

      if(userAddition){
          const userAdditionParse = JSON.parse(userAddition);
          const role = userAdditionParse.role;
          setUserRole(role);
      }
    }, []);

    if(userRole){
        return (
            <>
            <div className="footer">
                <button className="btn btn-outline-danger mt-2" onClick={() => logout()}>Logout</button>
            </div>
            </>
        )
    }
    else{
        return(
            <>
                <div className="footer"></div>
            </>
        )
    }

}