var reptiletype = context.variableManager.getValue("myAnimal");

var reptilelower = lower(reptiletype)
               
var typeid;
var resultid;

switch (reptilelower) {
    case "rattlesnake":
        resultid = "RP-SN-01";
        typeid="EST-11";
        break;
    case "iguana":
        resultid= "RP-LI-02";
        typeid="EST-13";
         break;
    default:
        resultid = "Nothing Found";
}

computedvalue(resultid);
itemval(typeid);