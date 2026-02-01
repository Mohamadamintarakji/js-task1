let monthCost = 350,
    personalTraining=200;

let monthNo= +prompt("Enter Number of month");
let cost=monthCost*monthNo;
console.log("cost: "+ cost)
if( monthNo>=6 && monthNo<12){
    discont=cost*(10/100);
    cost=cost-discont+personalTraining;
    console.log("Your Discount 10%: "+discont);
    console.log("The Cost After Discount: "+cost);
}else if(monthNo>=12){
    discont=cost*(15/100);
    cost=cost-discont+personalTraining;
    console.log("Your Discount 15%: "+discont);
    console.log("The Cost After Discount: "+cost);
}else{
    cost=monthCost*monthNo+personalTraining;
}
let vat=14/100;
let costVat=vat*cost;
cost=costVat+cost;
console.log("Your vat:"+costVat);
console.log("Total Cost VAT:"+cost);

