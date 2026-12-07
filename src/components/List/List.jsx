import React, {useRef, useEffect, createRef} from 'react'
import  {CircularProgress, Grid, Typography, InputLabel, MenuItem, FormControl, Select} from '@material-ui/core'

import useStyles from './styles'
import PlaceDetails from '../PlaceDetails/PlaceDetails';

const List =({places,childClicked, isLoading,error,rating,type, setRating, setType}) => {
    const classes = useStyles();
    const elRefs = useRef([]);

    useEffect(() => {
        elRefs.current = Array(places?.length || 0).fill(null).map((_, i) => elRefs.current[i] || createRef());
    }, [places]);

    useEffect(() => {
        if (childClicked !== null) {
            elRefs.current[childClicked]?.current?.scrollIntoView({behavior:'smooth', block:'start'});
        }
    }, [childClicked]);


  return (
    <div className={classes.container}>
        <Typography variant='h4'>Restaurants,Hotels & attractions around you</Typography>
        {isLoading ? (
            <div className={classes.loading}>
                <CircularProgress size='5rem'/>
            </div>
        ):(
            <>
        {error && <Typography color="error" role="alert">{error}</Typography>}
        <FormControl className={classes.formControl}>
            <InputLabel>Type</InputLabel>
            <Select value={type} onChange={(e) => setType(e.target.value)}>
                <MenuItem value='restaurants'>Restaurants</MenuItem>
                <MenuItem value='hotels'>Hotels</MenuItem>
                {/* <MenuItem value='bookstores'>Bookstores</MenuItem> */}
                <MenuItem value='attractions'>Attractions</MenuItem>


            </Select>
        </FormControl>
        <FormControl className={classes.formControl}>
            <InputLabel>Rating</InputLabel>
            <Select value={rating} onChange={(e) => setRating(e.target.value)}>
                <MenuItem value={0}>All</MenuItem>
                <MenuItem value={3}>Above 3.0</MenuItem>
                <MenuItem value={4}>Above 4.0</MenuItem>
            </Select>
        </FormControl>
        <Grid container spacing={3} className={classes.list}>
            {places?.map((place,i)=>(
                <Grid item key={place.location_id || `${place.name}-${i}`} xs={12}>
                   <PlaceDetails refProp={elRefs.current[i]} place={place} />
                 </Grid>
            ))}
        </Grid>
        </>
        )}
    </div>
  )
}

export default List