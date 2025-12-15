import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Box } from '@mui/material'
import '../src/index.css'

import Feed from './Componants/Feed'
import VideoDetail from './Componants/VideoDetail'
import ChannelDetail from './Componants/ChannelDetail'
import SearchFeed from './Componants/SearchFeed'
import Navbar from './Componants/Navbar'

export const App = () => {
    return (
        <BrowserRouter>
            <Box sx={{ backgroundColor: '#000' }}>
                <Navbar />
                <Routes>
                    <Route path='/' element={<Feed />} />
                    <Route path='/video/:id' element={<VideoDetail />} />
                    <Route path='/channel/:id' element={<ChannelDetail />} />
                    <Route path='/search/:searchTerm' element={<SearchFeed />} />
                </Routes>
            </Box>
        </BrowserRouter>
    )
}
export default App