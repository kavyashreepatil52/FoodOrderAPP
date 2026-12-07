import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Box, Card, Typography, TextField, Button, Alert, Tabs, Tab, Chip } from "@mui/material";
import api, { err } from "../api"; import { login } from "../store";
export default function Login() {
  const d = useDispatch(), nav = useNavigate(), [tab, setTab] = useState(0), [f, setF] = useState({ username: "", password: "", email: "", phone: "" }), [e, setE] = useState("");
  const set = (k) => (x) => setF({ ...f, [k]: x.target.value });
  const go = async () => { setE(""); try {
    if (tab === 1) await api.post("/register/", f);
    const u = await d(login({ username: f.username, password: f.password })).unwrap();
    nav(u.role === "kitchen" ? "/kitchen" : u.role === "admin" ? "/admin" : "/menu");
  } catch (x) { setE(x?.message === "Rejected" || x?.code ? "Wrong username or password." : err(x)); } };
  return (<Card sx={{ maxWidth: 440, mx: "auto", mt: 3, p: 3, border: "1px solid #F3E3C8" }}>
    <Typography variant="h5" mb={1}>Welcome to FoodOrderPro</Typography>
    <Tabs value={tab} onChange={(_, v) => setTab(v)} sx={{ mb: 2 }}><Tab label="Sign in" /><Tab label="Create account" /></Tabs>
    <Box sx={{ display: "grid", gap: 2 }}>
      <TextField label="Username" value={f.username} onChange={set("username")} />
      {tab === 1 && <><TextField label="Email" value={f.email} onChange={set("email")} /><TextField label="Phone" value={f.phone} onChange={set("phone")} /></>}
      <TextField label="Password" type="password" value={f.password} onChange={set("password")} onKeyDown={(x) => x.key === "Enter" && go()} />
      {e && <Alert severity="error">{e}</Alert>}
      <Button variant="contained" size="large" onClick={go}>{tab ? "Create account" : "Sign in"}</Button>
      {tab === 0 && <Box><Typography variant="caption" color="text.secondary">Demo accounts (tap to fill, password pass1234):</Typography>
        <Box sx={{ display: "flex", gap: 1, mt: 0.5 }}>{["customer", "kitchen", "admin"].map((u) => <Chip key={u} label={u} onClick={() => setF({ ...f, username: u, password: "pass1234" })} />)}</Box></Box>}</Box></Card>);
}
