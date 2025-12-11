import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

export const Loader = () => {
    return (
        <Box sx={{ display: "flex" }}>
            <CircularProgress color="primary" size={100}/>
        </Box>
    );
};
