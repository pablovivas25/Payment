import dotenv from 'dotenv';
import express from 'express';
import userRoutes from "./interfaces/http/routes/userRoutes.js";
import transactionRoutes from "./interfaces/http/routes/transactionRoutes.js";

dotenv.config();

const app=express();
const PORT=process.env.PORT || 3000;

app.get("/health",(req,res)=>{
    res.send("OK");
});

app.use(express.json());
app.use("/users",userRoutes);
app.use("/transactions",transactionRoutes);

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});