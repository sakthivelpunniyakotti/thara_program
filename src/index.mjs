import express from "express";
import dotenv from 'dotenv'; // not working
import cors from 'cors';

import loginRouter from "./routes/loginRoutes.mjs";
import CommonRouter from "./routes/commonRoutes.mjs";

dotenv.config({ path: './.env' });

const app = express();
const PORT = process.env.PORT || 3003;


// middlewares
app.use(express.json());
app.use(cors({
  origin: 'http://localhost:3001', // Angular dev server
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
// routes
app.use(CommonRouter);
app.use(loginRouter);



app.listen(3003,() => {
    console.log('server is listening on port',3003)
})


