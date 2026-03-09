import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

// eslint-disable-next-line react/prop-types
export default function AddUserModal({ open, onClose }) {
    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle>Add User</DialogTitle>

            <DialogContent>
                {/* form will come next */}
                Add User Form Goes Here
            </DialogContent>

            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button variant="contained">Save</Button>
            </DialogActions>
        </Dialog>
    );
}
