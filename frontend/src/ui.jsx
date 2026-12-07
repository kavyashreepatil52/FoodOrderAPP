import { useEffect, useState } from "react";
import { Box } from "@mui/material";
export const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
// Photo order: your own file in /public/images, then the online photo, then an emoji tile.
export function Pic({ src, name, emoji = "🍽️", h = 190, round, size = 64 }) {
  const list = [`/images/${slug(name)}.jpg`, src].filter(Boolean), [i, setI] = useState(0);
  return (<Box sx={{ height: round ? size : h, width: round ? size : "100%", borderRadius: round ? "50%" : 0, flexShrink: 0, overflow: "hidden", display: "grid", placeItems: "center",
    fontSize: round ? size / 2 : 64, background: "linear-gradient(135deg,#FDE3B4,#F59E0B)" }}>
    {i >= list.length ? emoji : <img key={list[i]} src={list[i]} alt={name} loading="lazy" onError={() => setI(i + 1)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}</Box>);
}
export function Countdown({ to }) {
  const [n, setN] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setN(Date.now()), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.floor((new Date(to) - n) / 1000)), p = (x) => String(x).padStart(2, "0");
  return <>{p(Math.floor(s / 86400))}d : {p(Math.floor((s % 86400) / 3600))}h : {p(Math.floor((s % 3600) / 60))}m : {p(s % 60)}s left</>;
}
export function beep() { try { const c = new AudioContext(), o = c.createOscillator(); o.connect(c.destination); o.frequency.value = 880; o.start(); o.stop(c.currentTime + 0.25); } catch { /* ignore */ } }
