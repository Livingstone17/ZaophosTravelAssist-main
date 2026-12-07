import axios from "axios";

export const getPlacesData = async (type, sw, ne, signal) => {
    const url = process.env.REACT_APP_RAPID_API_KEY;
    if (!url) {
        throw new Error("Places API is not configured. Set RAPID_API_KEY to a server-side proxy.");
    }

    const { data } = await axios.get(url, {
        params: {
            type,
            bl_latitude: sw.lat,
            bl_longitude: sw.lng,
            tr_longitude: ne.lng,
            tr_latitude: ne.lat
        },
        signal
    });

    return Array.isArray(data) ? data : data.data || [];
};

