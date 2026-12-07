import React, { useEffect, useMemo, useRef, useState } from 'react'
import Header from './components/Header/Header'
import List from './components/List/List'
import Map from './components/Map/Map'
import { CssBaseline, Grid, Typography } from '@material-ui/core'
import { LoadScript } from '@react-google-maps/api'
import { getPlacesData } from './api/api'
import ErrorBoundary from './components/ErrorBoundary'

const DEFAULT_COORDINATES = { lat: 37.7749, lng: -122.4194 };
const GOOGLE_MAP_LIBRARIES = ['places'];

function App() {

    const [places, setPlaces] = useState([]);
    const [coordinates, setCoordinates] = useState(DEFAULT_COORDINATES)
    const [bounds, setBounds] = useState({});
    const [childClicked, setchildClicked] = useState(null)
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');
    const [type, setType] = useState('restaurants');
    const [rating, setRating] = useState(0);
    const abortControllerRef = useRef(null);

    useEffect(() => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition(
            ({ coords: { latitude, longitude } }) => setCoordinates({ lat: latitude, lng: longitude }),
            () => setError(''),
            { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
        )
    }, [])

    const filteredPlaces = useMemo(
        () => places.filter((place) => !rating || Number(place.rating) >= Number(rating)),
        [places, rating]
    );

    useEffect(() => {
        if (bounds.sw && bounds.ne) {
            abortControllerRef.current?.abort();
            abortControllerRef.current = new AbortController();
            setIsLoading(true)
            setError('')
            getPlacesData(type, bounds.sw, bounds.ne, abortControllerRef.current.signal)
                .then((data) => {
                    setPlaces(data?.filter((place) => place.name && Number(place.num_reviews) > 0) || []);
                })
                .catch((requestError) => {
                    if (requestError.name !== 'CanceledError' && requestError.code !== 'ERR_CANCELED') {
                        setError(requestError.message || 'Unable to load places.');
                        setPlaces([]);
                    }
                })
                .finally(() => setIsLoading(false));
        }
        return () => abortControllerRef.current?.abort();
    }, [type, bounds]);

    const googleMapsApiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

    if (!googleMapsApiKey) {
        return <Typography role="alert" color="error" style={{ padding: 24 }}>
            Google Maps is not configured. Set REACT_APP_GOOGLE_MAPS_API_KEY.
        </Typography>;
    }

    return (
        <LoadScript googleMapsApiKey={googleMapsApiKey} libraries={GOOGLE_MAP_LIBRARIES}>
            <CssBaseline />
            <Header setCoordinates={setCoordinates} />
            <Grid container spacing={3} style={{ width: '100%' }}>
                <ErrorBoundary>
                    <Grid item xs={12} md={4}>
                        <List places={filteredPlaces} childClicked={childClicked}
                            isLoading={isLoading} error={error} type={type} setType={setType} rating={rating} setRating={setRating} />
                    </Grid>
                </ErrorBoundary>
                <ErrorBoundary>
                    <Grid item xs={12} md={8}>
                        <Map
                            setCoordinates={setCoordinates}
                            setBounds={setBounds}
                            coordinates={coordinates}
                            places={filteredPlaces}
                            setChildClicked={setchildClicked}
                        />
                    </Grid>
                </ErrorBoundary>
            </Grid>
        </LoadScript>
    )
}

export default App