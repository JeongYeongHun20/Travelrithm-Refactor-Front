import { Box, Typography } from "@mui/material"


const Footer = () => {
    return (
        <>
            <Box component="footer" sx={{   width: '100%', py: 2, px: 3, mt: 'auto', backgroundColor: '#f5f5f5', display: 'flex', justifyContent: 'center', alignItems: 'center',}}>
                <Typography variant="body2" color="text.secondary" align="center">
                    © 2025 Travelrihtm. All rights reserved.
                </Typography>
            </Box>
        </>
    )
}

export default Footer