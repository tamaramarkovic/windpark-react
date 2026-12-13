'use client'

import { MapContainer, Marker, Popup, TileLayer, useMapEvent, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-defaulticon-compatibility"
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css'

export default function GeographyMap(props: any){
    const { position, zoom, handleClick, className, markers } = props

    const apiKey = "36f9d760b650f5ded37c90f3d347e351";

    const MapEvents = () => {
        useMapEvents({
            click(e){
                handleClick?.(e);
            },
        });
        return false;
    }

    return (
        <>
        <MapContainer center={position} zoom={zoom} scrollWheelZoom={false} id="map" className={className}>
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.rs/copyright">OpenStreetMap</a> contributors' url="https://tiles.openstreetmap.rs/lat/{z}/{x}/{y}.png"></TileLayer>
            <TileLayer
                attribution='&copy; <a href="https://openweathermap.org/">OpenWeatherMap</a>'
                url={`http://maps.openweathermap.org/maps/2.0/weather/WND/{z}/{x}/{y}?appid=${apiKey}`}
                opacity={1}
            />
            <MapEvents></MapEvents>
            {markers}
        </MapContainer>
        </>
    );

}