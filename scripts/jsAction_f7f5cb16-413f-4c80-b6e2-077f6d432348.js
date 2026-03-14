var dogtype = context.variableManager.getValue("myAnimal");

var doglower = lower(dogtype);

var resultid;
var typeid;

switch (doglower) {
    case "bulldog":
        resultid = "K9-BD-01";
        typeid="EST-6";
        break;
    case "poodle":
        resultid= "K9-PO-02";
        typeid="EST-8";
         break;
     case "dalmation":
        resultid = "K9-DL-01";
        typeid="EST-9";
        break;
    case "golden retriever":
        resultid= "K9-RT-01";
        typeid="EST-28";
         break;
    case "labrador retriever":
        resultid= "K9-RT-02";
        typeid="EST-22";
         break;
    case "chihuahua":
        resultid= "K9-CW-01";
        typeid="EST-26";
         break;
    default:
        resultid = "Nothing Found";
}

computedvalue(resultid);
itemval(typeid);