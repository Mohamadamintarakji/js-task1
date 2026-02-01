let totalKW=+prompt("Enter Your Total KW");
let cost=1;
let service =5;
if(totalKW>100){
    totalKW=totalKW-100;
    cost=(100*0.75)+(totalKW*1.20);
    console.log("Cost: "+cost);
    cost=cost+service;
    console.log("Cost With Service 5+ :",cost);
}else{
    cost=totalKW*0.75;
    console.log("Cost: "+cost);
    cost=cost+service;
    console.log("Cost With Service 5+ :",cost);
}
let vat=cost*(14/100);
cost=vat+cost;

console.log("Your Total Electricity Bill Is :", cost);