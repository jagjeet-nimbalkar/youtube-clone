import axios from "axios";

const BASE_URI = "https://youtube-v31.p.rapidapi.com";

export const fetchFromApi = async (url) => {
    const { data } = await axios.get(`${BASE_URI}/${url}`, {
        params: {
            maxResults: 50,
        },
        headers: {
            "x-rapidapi-key": process.env.REACT_APP_RAPID_API_KEY,
            "x-rapidapi-host": "youtube-v31.p.rapidapi.com",
        },
    });

    return data;
};
