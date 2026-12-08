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
            <footer className="footer sm:footer-horizontal footer-center bg-base-300 text-base-content p-4">
                <aside>
                    <button className="btn btn-active btn-error" type="button" onClick={() => logout()}>Logout</button>
                </aside>
            </footer>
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