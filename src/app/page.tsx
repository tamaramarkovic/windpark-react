'use client'

import { useEffect, useState } from 'react';
import './page.css';
import { redirect, RedirectType } from 'next/navigation';
import { logout } from '@/actions/authentification';

export default function Home() {
  
    const [ userRole, setUserRole ] = useState(null);

    useEffect(() => {
      const userAddition = localStorage.getItem("userAddition");

      if(userAddition){
          const userAdditionParse = JSON.parse(userAddition);
          const role = userAdditionParse.role;
          setUserRole(role);
      }
    }, []);

    if(userRole == "Admin"){
        return (
          <>
            <div className="button-page">
              <div className="button-up-admin" onClick={() => redirect("/admin/users", RedirectType.push)}>
                <h3 className="button-up-text-admin">Users</h3>
              </div>
              <div className="d-flex justify-content-between align-items-center w-25">
                <div className="button-left" onClick={() => redirect("/admin/windSettings", RedirectType.push)}>
                  <p className="button-left-text">Wind settings</p>
                </div>
                <div className="button-right" onClick={() => redirect("/user/windTurbines", RedirectType.push)}>
                  <p className="button-right-text">Wind turbines</p>
                </div>
              </div>
            </div>
          </>
        );
    }
    else if(userRole == "User"){
        return (
          <>
            <div className="button-page">
              <div className="button-up">
                <h3 className="button-up-text" style={{cursor: "default"}}>Windpark</h3>
              </div>
              <div className="d-flex justify-content-between align-items-center w-25">
                <div className="button-left" onClick={() => redirect("/user/windTurbine", RedirectType.push)}>
                  <p className="button-left-text">Add wind turbine</p>
                </div>
                <div className="button-right" onClick={() => redirect("/user/windTurbines", RedirectType.push)}>
                  <p className="button-right-text">All wind turbines</p>
                </div>
              </div>
            </div>
          </>
        );
    }
    else{
        return (
          <>
            <div className="button-page">
              <div className="button-up" style={{cursor: "default"}}>
                <h3 className="button-up-text">Windpark</h3>
              </div>
              <div className="d-flex justify-content-between align-items-center w-25">
                <div className="button-left" onClick={() => redirect("/user/register", RedirectType.push)}>
                  <h3 className="button-left-text">Register</h3>
                </div>
                <div className="button-right" onClick={() => redirect("/user/login", RedirectType.push)}>
                  <h3 className="button-right-text">Login</h3>
                </div>
              </div>
            </div>
          </>
        );
    }
    
}
