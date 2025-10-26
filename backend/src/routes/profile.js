import { Router } from "express";
import User from "../models/User.js";
import { requireAuth } from "../middleware/auth.js";
const r = Router();

r.get("/", requireAuth, async (req,res)=>{
  const u = await User.findById(req.userId).lean();
  if(!u) return res.status(404).json({error:"not_found"});
  res.json({ id:u._id, email:u.email, name:u.name, colony:u.colony, baselines:u.baselines });
});

r.patch("/", requireAuth, async (req,res)=>{
  const { name, colony, baselines } = req.body;
  const u = await User.findByIdAndUpdate(req.userId, { $set:{ name, colony, baselines }}, { new:true });
  res.json({ id:u._id, email:u.email, name:u.name, colony:u.colony, baselines:u.baselines });
});

export default r;
