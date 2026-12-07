import React from 'react'
import {Box,Typography,Button,Card,CardMedia,CardContent,CardActions,Chip} from '@material-ui/core'
import LocationOnOutlined from '@material-ui/icons/LocationOnOutlined';
import { PhoneOutlined } from '@material-ui/icons';
import { Rating } from '@material-ui/lab';

import useStyles from './styles'

function PlaceDetails({place,refProp}) {
    const classes = useStyles();
  return (
    <Card elevation={6} ref={refProp}>
        <CardMedia style={{height:360}}
         image={place.photo?.images?.large?.url || 'https://www.foodserviceandhospitality.com/wp-content/uploads/2016/09/Restaurant-Placeholder-001.jpg'}
         title={place.name}
         />
         <CardContent>
            <Typography gutterBottom variant='h5'>{place.name}</Typography>
            <Rating size='small' value={Number(place.rating)} readOnly />
            <Box display='flex' justifyContent="space-between">
                <Typography variant='subtitle1'>Price</Typography>
                <Typography gutterBottom variant='subtitle1'>{place.price_level}</Typography>
            </Box>
            <Box display='flex' justifyContent="space-between">
                <Typography variant='subtitle1'>Ranking</Typography>
                <Typography gutterBottom variant='subtitle1'>{place.ranking}</Typography>
            </Box>
            {place?.awards?.map((award,index)=>(
                <Box key={award.display_name || index} my={1} display='flex' justifyContent="space-between">
                    {award.images?.small && <img src={award.images.small} alt={award.display_name} />}
                    <Typography variant='subtitle2' color='textSecondary'>{award.display_name}</Typography>
                </Box>
            ))}
            {place?.cuisine?.map(({name})=> (
                <Chip key={name} size='small' label={name} className={classes.chip}/>
            ))}
            {place?.address && (
                <Typography gutterBottom variant='subtitle2' color='textSecondary' className={classes.subtitle}>
                    <LocationOnOutlined /> {place.address}
                </Typography>
            )}
            {place?.phone && (
                <Typography gutterBottom variant='subtitle2' color='textSecondary' className={classes.spacing}>
                    <PhoneOutlined /> {place.phone}
                </Typography>
            )}
            <CardActions>
                {place.web_url && <Button size='small' color='primary' component="a" href={place.web_url} target="_blank" rel="noopener noreferrer">See More</Button>}
                {place.website && <Button size='small' color='primary' component="a" href={place.website} target="_blank" rel="noopener noreferrer">Website</Button>}
            </CardActions>
         </CardContent>
    </Card>
  )
}

export default PlaceDetails