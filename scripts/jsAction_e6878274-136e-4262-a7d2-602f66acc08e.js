var birdstype = context.variableManager.getValue("myAnimal");

var birdslower = lower(birdstype);
var typeid;
var resultid;

switch (birdslower) {
    case "amazon parrot":
        resultid = "AV-CB-01";
        typeid="EST-18";
        break;
    case "finch":
        resultid= "AV-SB-02";
        typeid="EST-19";
         break;
    default:
        resultid = "Nothing Found";
}
var computedValue=birdslower;
logger.info("Variable value: " + birdslower);
logger.info("Birds ID: " + resultid);
logger.info("Birds IDCa: " + typeid);
computedvalue(resultid);
itemval(typeid);