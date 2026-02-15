import { Box, Stack } from "@mui/material"
import { logo } from "../../constants"
import { colors } from "../../constants/colors"
import { NavLink } from "react-router-dom"
import {SearchBar} from "../"

const Navbar = () => {
    return (
        <Stack
            direction={'row'}
            alignItems={'center'}
            justifyContent={'space-between'}
            p={2}
            sx={{ position: 'sticky', top: 0, zIndex: "999", backgroundColor: "white"}}
            height={'10vh'}
        >
            <NavLink to={'/'}>
                <img src={logo} alt="Main logo" height={40} />
            </NavLink>
            <SearchBar/>
            <Box />
        </Stack>
    )
}

export default Navbar
