import React from 'react'
import { useState, useEffect } from 'react';
import { Box, Typography, Stack } from '@mui/material'
import { fetchFromApi } from '../utils/apiFetch';
import { useParams } from 'react-router-dom';

import Videos from './Videos';
import SideBar from './SideBar';

const SearchFeed = () => {
    const [selectedCategory, setSelectedCategory] = useState("New");

    const [videos, setVideos] = useState([]);
    const { searchTerm } = useParams();
    useEffect(() => {
        fetchFromApi(`search?part=snippet&q=${searchTerm}`)
            .then((data) => setVideos(data.items))
    }, [searchTerm]);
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
                        Results For <span style={{ color: '#e41616d7', margin: '1px' }}>{searchTerm}</span>Videos
                    </Typography>
                    <Videos videos={videos} />
                </Box>

            </Stack>
        </>
    )
}

export default SearchFeed;