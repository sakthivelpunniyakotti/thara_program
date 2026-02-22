import { Router } from "express";

import {responseStructure} from "../utlis/responseStructure.mjs";
import { resetResponseStructure } from "../utlis/responseStructure.mjs";

const CommonRouter = Router();

CommonRouter.get('/others/role',(req,res) => {

    resetResponseStructure();

    // need to add database here - start

    // end
    res.status(200).send(responseStructure);
})

CommonRouter.get('/student/grade',(req,res) => {

    resetResponseStructure();
    // need to add database here - start

    // end
    res.status(200).send(responseStructure);
})

export default CommonRouter;