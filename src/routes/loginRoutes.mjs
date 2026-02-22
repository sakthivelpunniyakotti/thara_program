import { Router } from "express";
import { loginOtherValidator, loginStudentValidator } from "../validatorSchema.mjs";
import { validationResult } from "express-validator";

import {resetResponseStructure, responseStructure} from "../utlis/responseStructure.mjs";

const loginRouter = Router();

// login route
loginRouter.post('/login/student',loginStudentValidator,(req,res) => {
    resetResponseStructure();
    const error = validationResult(req);
    
    if(!error.isEmpty()) {
      responseStructure.statusCode = "400";
      responseStructure.statusMsg = "failed";
      responseStructure.errorMsg = error;
      return res.status(400).send(responseStructure);
    } 

    // need to add database here - start

    // end
    responseStructure.errorMsg = [];
    responseStructure.statusCode= 200;
    responseStructure.statusMsg = "success"
    res.status(200).send(responseStructure)
})

loginRouter.post('/login/others',loginOtherValidator,(req,res) => {
    resetResponseStructure();
    const error = validationResult(req);

    if(!error.isEmpty()) {
      responseStructure.statusCode = "400";
      responseStructure.statusMsg = "failed";
      responseStructure.errorMsg = error;
      return res.status(400).send(responseStructure);
    } 

    // need to add database here - start

    // end
    responseStructure.errorMsg = [];
    responseStructure.statusCode= 200;
    responseStructure.statusMsg = "success"
    res.status(200).send(responseStructure)


})

export default loginRouter;

