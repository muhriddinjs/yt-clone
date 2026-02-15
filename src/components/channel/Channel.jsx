import { NavLink, useParams } from "react-router-dom"
import { Button } from "@mui/material"


const Channel = () => {
    const params = useParams();
    console.log(params)
    return (
        <>
            <p>It is Channel comp</p>
            <NavLink to={'/'}>
                <Button variant="text">Main</Button>
            </NavLink>
        </>
    )
}

export default Channel
