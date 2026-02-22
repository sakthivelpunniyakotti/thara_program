import { checkSchema } from "express-validator";

const userNameValidator = {
       notEmpty:{
        errorMessage: "User Name can't be empty"
       },
       isLength: {
        options: {
            max: 30,
            min: 3
        },
        errorMessage: "Allowed character max of 30 min of 5"
       },
       isString:{
        errorMessage: "Name can't be numeric"
       }
    }

const passwordValidator = {
        notEmpty:{
            errorMessage:"Password can't be empty"
        },
        isAlphanumeric:{
            errorMessage:"Password need to be alphanumeric"
        },
        isLength:{
            options:{
                max:15,
                min:5
            },
            errorMessage: "Password character min of 5 max of 15"
        }
    }

export const loginStudentValidator = checkSchema({
    userName: userNameValidator,
    id: {
        isNumeric: {
            errorMessage: "Only numeric is allowed"
        },
        notEmpty: {
            errorMessage: "Id can't be empty"
        },
        isLength: {
            options: {
                max:5
            },
            errorMessage: "Max of 5 digits allowed"
        }
    },
    grade: {
        notEmpty: {
            errorMessage: "Grade can't be empty"
        },
    }
})

export const loginOtherValidator = checkSchema({
    userName: userNameValidator,
    password: passwordValidator,
    role : {
        notEmpty : {
            errorMessage: "Role can't be empty"
        }
    }
})