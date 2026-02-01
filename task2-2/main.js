let itemPrice=+prompt ("Enter The Item Price :");
let quantity=+prompt("Quantity of item");
let shipping=60;
let subTotal=itemPrice*quantity;

if(subTotal<1000){
    subTotal=subTotal+60;
    console.log("You have shipping cost +60 :"+subTotal );
}else{
    console.log("FREE shipping");
    console.log("Subtotal :" + subTotal);
}
let cuppon=prompt( "Enter Your Cuppon");
if(cuppon=="save10"){
   let discount=subTotal*(10/100);
    subTotal=subTotal-discount;
    console.log("Sub Total After Discount :"+ subTotal);
}
let vat = (14/100)*subTotal;
subTotal=subTotal+vat;

console.log("You Sub Total Fotaora :" +subTotal);