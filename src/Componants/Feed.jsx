import React from 'react'
import { useState, useEffect } from 'react';
import { Box, Stack, Typography } from '@mui/material'
import { fetchFromApi } from '../utils/apiFetch';

import SideBar from './SideBar';
import Videos from './Videos';

const Feed = () => {
    const [selectedCategory, setSelectedCategory] = useState("New");
    const [videos, setVideos] = useState([]);
    useEffect(() => {
        fetchFromApi(`search?part=snippet&q=${selectedCategory}`)
            .then((data) => setVideos(data.items))
    }, [selectedCategory]);

    return (
        <>
            <Stack sx={{ flexDirection: { sx: "column", md: "row" } }}>
                <Box sx={{ height: { sx: 'auto', md: '92vh' }, borderRight: '2px solid #3d3d3d', px: { sx: 0, md: 2 } }}>
                    <SideBar selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
                    <Typography className='copyright' variant='body2' sx={{ mt: 1.5, color: '#fff' }}>
                        {"@Copy Right 2026"}
                    </Typography>
                </Box>
                <Box p={2} sx={{ overflow: 'auto', height: '90vh', flex: 2 }}>
                    <Typography variant='h4' fontWeight="bold" mb={2} sx={{ color: 'white' }}>
                        {selectedCategory} <span style={{ color: '#f31503', margin: '1px' }}>Videos</span>
                    </Typography>
                    <Videos videos={videos} />
                </Box>
            </Stack>
        </>
    )
}

export default Feed;