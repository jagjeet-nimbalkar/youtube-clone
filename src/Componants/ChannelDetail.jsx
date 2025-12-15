import React from 'react'
import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Box } from '@mui/material'

import Videos from './Videos'
import ChannelCard from './ChannelCard'
import { fetchFromApi } from '../utils/apiFetch'

const ChannelDetail = () => {
    const [videos, setVideos] = useState([]);
    const [channelDetail, setChannelDetail] = useState(null);
    const { id } = useParams();
    useEffect(() => {
        fetchFromApi(`channels?part=snippet,statistics&id=${id}`)
            .then((data) => setChannelDetail(data?.items[0]));

        fetchFromApi(`search?channelId=${id}&part=snippet&order=date`)
            .then((data) => setVideos(data?.items));
    }, [id])

    return (
        <Box minHeight="95vh">
            <Box>
                <ChannelCard channelDetail={channelDetail} />
            </Box>

            <Box display="flex" p={2}>
                <Box sx={{ mr: { sm: '100px' } }} />
                <Videos videos={videos} />
            </Box>

        </Box>
    )
}

export default ChannelDetail