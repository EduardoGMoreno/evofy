import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";

const APR_BASE = Number(process.env.APR_BASE || 45);
const r = Router();

function computeScore({mov=0.6, util=0.3, spend=0.4}){
  return Math.round(100*(0.4*mov + 0.3*util + 0.3*spend));
}
function computeAPR(score){
  const delta = Math.min(Math.max(score-60,0),40)*0.05; // tope -2.0%
  return +(APR_BASE - delta).toFixed(2);
}

// GET /score -> Home: Impact Score + APR + KPIs
r.get("/", requireAuth, async (req,res)=>{
  // TODO: reemplazar con agregaciones reales; estos son valores de demo
  const mov=0.7, util=0.25, spend=0.38; // [0..1]
  const score = computeScore({mov, util, spend});
  const apr = computeAPR(score);
  const deltas = { co2: +(mov*2.5).toFixed(1), water: Math.round(util*80), spendGreen: spend };
  res.json({ score, apr, deltas });
});

export default r;