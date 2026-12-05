import { MapContainer, Marker, Popup, TileLayer, useMapEvent, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import "leaflet-defaulticon-compatibility"
import 'leaflet-defaulticon-compatibility/dist/leaflet-defaulticon-compatibility.css'

export default function GeographyMap(props: any){
    const { position, zoom, handleClick } = props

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
        <MapContainer center={position} zoom={zoom} scrollWheelZoom={false} id="map">
            <TileLayer attribution='&copy; <a href="https://www.openstreetmap.rs/copyright">OpenStreetMap</a> contributors' url="https://tiles.openstreetmap.rs/lat/{z}/{x}/{y}.png"></TileLayer>
            <MapEvents></MapEvents>
        </MapContainer>
        </>
    );

}