import React from 'react'
import { GoogleMap, MarkerF } from '@react-google-maps/api'
import {useMediaQuery} from '@material-ui/core'
import useStyles from './styles'

function Map({setCoordinates,setBounds,coordinates,places,setChildClicked}) {
    const classes = useStyles();
    const isDesktop = useMediaQuery('(min-width:600px)')
    const containerStyle = { width: '100%', height: '85vh' };

    const updateMapState = (map) => {
        if (!map) return;
        const center = map.getCenter();
        const bounds = map.getBounds();
        if (center) setCoordinates({ lat: center.lat(), lng: center.lng() });
        if (bounds) {
            setBounds({
                ne: { lat: bounds.getNorthEast().lat(), lng: bounds.getNorthEast().lng() },
                sw: { lat: bounds.getSouthWest().lat(), lng: bounds.getSouthWest().lng() }
            });
        }
    };

  return (
    <div className={classes.mapContainer}>
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={coordinates}
            zoom={14}
            options={{ disableDefaultUI: !isDesktop, zoomControl: true }}
            onLoad={updateMapState}
            onIdle={updateMapState}
        >
            {places?.map((place,i)=>(
                place.latitude != null && place.longitude != null && (
                    <MarkerF
                        key={place.location_id || `${place.name}-${i}`}
                        position={{ lat: Number(place.latitude), lng: Number(place.longitude) }}
                        title={place.name}
                        onClick={()=>setChildClicked(i)}
                    />
                )
            ))}
        </GoogleMap>
    </div>
  )
}

export default Map