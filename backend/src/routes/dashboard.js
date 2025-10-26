import { Router } from "express";
import dayjs from "dayjs";
import { requireAuth } from "../middleware/auth.js";

const r = Router();
r.get("/", requireAuth, async (req,res)=>{
  // Demo: progreso colonia + bote + tiempo restante
  const weekEnd = dayjs().endOf("week");
  const remainingH = weekEnd.diff(dayjs(), "hour");
  const data = {
    colony: "Centro",
    progressPct: 72,     // progreso hacia meta semanal
    pot: 950,            // puntos de jackpot
    timeLeftHours: remainingH,
    missions: [
      { id:"m1", title:"Camina 2 km",    status:"active" },
      { id:"m2", title:"Sube tu recibo", status:"active" },
      { id:"m3", title:"Compra en un mercado", status:"active" }
    ]
  };
  res.json(data);
});

export default r;