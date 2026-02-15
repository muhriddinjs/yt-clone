import { IconButton, Paper } from '@mui/material' 
import { colors } from '../../constants/colors'
import { Search } from '@mui/icons-material'

const SearchBar = () => {
  return (
    <Paper component={'form'} sx={{border: `1px solid ${colors.secondary}`, pl:2, boxShadow: 'none'}}>
      <input className='search-box' type="text" placeholder='Search...'/>
      <IconButton>
        <Search/>
      </IconButton>
    </Paper>
  )
}

export default SearchBar
