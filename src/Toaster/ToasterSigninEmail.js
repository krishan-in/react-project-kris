import { Alert, Snackbar } from '@mui/material';
import React from 'react'

export default function ToasterSigninEmail({ message }) {
    const [open, setOpen] = React.useState(true);
    function handleClose(event, reason) {
        if (reason === "clickaway") {
            return;
        }
        setOpen(false);
    }

    return (
        <div>
            <Snackbar
                anchorOrigin={{
                    vertical: "top",
                    horizontal: "right"
                }}
                open={open}
                autoHideDuration={3000}
                onClose={handleClose}
            >
                <Alert onClose={handleClose} severity="warning" variant="filled" sx={{ width: '25vw' }}>
                    {message}
                </Alert>
            </Snackbar>
        </div>
    );
}















