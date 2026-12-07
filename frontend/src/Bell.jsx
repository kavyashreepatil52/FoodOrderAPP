import { useEffect, useRef, useState } from "react";
import { IconButton, Badge, Menu, MenuItem, Snackbar, Alert, Typography } from "@mui/material";
import { Notifications } from "@mui/icons-material";
import api from "./api"; import { beep } from "./ui";
export default function Bell({ uid }) {
  const [items, setItems] = useState([]), [anchor, setAnchor] = useState(null), [toast, setToast] = useState("");
  const key = `seen_${uid}`, [seen, setSeen] = useState(+localStorage.getItem(key) || 0), top = useRef(null);
  useEffect(() => {
    const load = () => api.get("/notifications/").then((r) => { const d = r.data, mx = d[0]?.id || 0;
      if (top.current !== null && mx > top.current) { setToast(d[0].message); beep(); } top.current = mx; setItems(d); }).catch(() => {});
    load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, []);
  const unread = items.filter((x) => x.id > seen).length;
  const open = (e) => { setAnchor(e.currentTarget); const mx = items[0]?.id || 0; setSeen(mx); localStorage.setItem(key, mx); };
  return (<>
    <IconButton onClick={open} aria-label="notifications"><Badge badgeContent={unread} color="error"><Notifications /></Badge></IconButton>
    <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)} PaperProps={{ sx: { maxWidth: 340 } }}>
      {items.length === 0 && <MenuItem disabled>No notifications yet</MenuItem>}
      {items.slice(0, 8).map((n) => <MenuItem key={n.id} sx={{ whiteSpace: "normal" }}><Typography variant="body2">{n.message}</Typography></MenuItem>)}</Menu>
    <Snackbar open={!!toast} autoHideDuration={4000} onClose={() => setToast("")} anchorOrigin={{ vertical: "top", horizontal: "center" }}><Alert severity="info" variant="filled">{toast}</Alert></Snackbar></>);
}
