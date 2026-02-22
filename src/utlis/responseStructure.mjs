export const responseStructure = {
        "statusCode": "",
        "statusMsg": "",
        "statusDesc": "",
        "errorMsg": [],
        "responseBody": []  
}

export function resetResponseStructure(){
    responseStructure.statusCode="";
    responseStructure.statusMsg="";
    responseStructure.statusDesc="";
    responseStructure.errorMsg=[];
    responseStructure.responseBody=[];
}

