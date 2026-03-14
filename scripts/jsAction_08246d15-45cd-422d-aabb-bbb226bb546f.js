var fishtype = context.variableManager.getValue("myAnimal");


var fishlower = lower(fishtype);

var resultid;
var typeid;

switch (fishlower) {
    case "koi":
        resultid = "FI-FW-01";
        typeid="EST-4";
        break;
    case "angel fish":
        resultid= "FI-SW-01";
        typeid="EST-1";
         break;
     case "tiger shark":
        resultid = "FI-SW-02";
        typeid="EST-3";
        break;
    case "goldfish":
        resultid= "FI-FW-02";
        typeid="EST-20";
         break;
    default:
        resultid = "Nothing Found";
}

logger.info("Variable value: " + fishlower);
logger.info("Fish ID: " + resultid);
computedvalue(resultid);
itemval(typeid);