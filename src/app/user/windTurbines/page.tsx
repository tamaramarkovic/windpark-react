'use client'

import { useEffect, useState } from 'react';
import './page.css';
import { getAllWindTurbines, getAllWindTurbinesByUserId } from '@/actions/windTurbine';
import dynamic from 'next/dynamic';
import { useProtectedFetch } from '@/middleware/useProtectedFetch';

const Map = dynamic(
    () => import('../../../components/geographyMap/GeographyMap'),
    {
        ssr: false
    }
)

export default function WindTurbines(){

    const [ windTurbines, setWindTurbines ] = useState<any | null>(null);

    const { data: dataAll } = useProtectedFetch(getAllWindTurbines, "Admin");
    const { data: dataByUserId } = useProtectedFetch(getAllWindTurbinesByUserId, "User");

    useEffect(() => {
        if (dataAll) setWindTurbines(dataAll);
        if (dataByUserId) setWindTurbines(dataByUserId);
    }, [dataAll, dataByUserId]);

    return(
        <Map position={[44, 21]} zoom={6.75} windTurbines={windTurbines}></Map>
    );
}