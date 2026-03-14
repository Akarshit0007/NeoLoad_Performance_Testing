var cattype = context.variableManager.getValue("myAnimal");

var catlower = lower(cattype)
 var typeid;        

var resultid;

switch (catlower) {
    case "manx":
        resultid = "FL-DSH-01";
        typeid="EST-14";
        break;
    case "persian":
        resultid= "FL-DLH-02";
         typeid="EST-16";
         break;
    default:
        resultid = "Nothing Found";
}

computedvalue(resultid);
itemval(typeid);