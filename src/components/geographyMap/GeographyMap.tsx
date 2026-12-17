'use client'

import { MapContainer, Marker, Popup, TileLayer, useMapEvent, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-defaulticon-compatibility"
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css'
import L from "leaflet"
import { useMemo } from "react"
import { redirect, RedirectType } from "next/navigation"
import { VelocityWindLayer } from "./VelocityWindLayer"

const markerIcon = L.icon({
    iconUrl: '/wind-turbine.png',
    popupAnchor: [16, 0]
})

export default function GeographyMap(props: any){
    const { position, zoom, handleClick, className, windTurbines } = props

    const apiKey = "36f9d760b650f5ded37c90f3d347e351";

    const MapEvents = () => {
        useMapEvents({
            click(e){
                handleClick?.(e);
            },
        });
        return false;
    }

    const markers = useMemo(() => windTurbines?.map((windTurbine: any) =>
        <Marker position={[windTurbine.positionX, windTurbine.positionY]} icon={markerIcon} key={windTurbine.id}>
            <Popup>
                <div className='d-flex justify-content-between align-items-center'>
                    <button onClick={() => redirect(`/user/powerSpeedChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary me-2">power-speed</button>
                    <button onClick={() => redirect(`/user/powerPriceProfitChart?turbineId=${windTurbine.id}`, RedirectType.push)} className="btn btn-outline-primary">power-price-profit</button>
                </div>
            </Popup>
        </Marker>
    ), [windTurbines])

    return (
        <>
        <MapContainer center={position} zoom={zoom} scrollWheelZoom={false} id="map" className={className}>
            <TileLayer url="https://tiles.openstreetmap.rs/lat/{z}/{x}/{y}.png" className="dark-map-tiles"></TileLayer>
            <VelocityWindLayer seed={Math.floor(new Date().getTime() / 3_600_000)} />
            <MapEvents></MapEvents>
            {markers}
        </MapContainer>
        </>
    );

}