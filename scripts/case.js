function lower(type){
    var lower = String(type)
                .replace(/"/g,"")   // remove quotes
                .trim()
                .toLowerCase();
    return lower;
    }
    
    
    function computedvalue(resultid){
   var computedValue=resultid;
 context.variableManager.setValue("itemno",computedValue);
 }
    
    function itemval(typeid){
        var computedValue=typeid;
      context.variableManager.setValue("itemid",computedValue);
    }
        