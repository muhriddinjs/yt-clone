import {Box, Button, Stack, Typography} from '@mui/material'
import { useState } from 'react'
import { colors } from '../../constants/colors'
import {Category} from '../'


const Main = () => {
  const [selectedCategory, setSelectedCategory] = useState('New')
  return (
    <Stack>
      <Category/>
      <Box height={'90vh'} px={8} py={4}>
        <Typography variant={'h4'} fontWeight={'bold'} mb={'2'}>
          {selectedCategory} <span style={{color: colors.secondary}}>videos</span>
        </Typography>
        videos
      </Box>
    </Stack>
  )
}

export default Main
