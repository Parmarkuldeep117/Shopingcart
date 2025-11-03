const a = [20, 30, 22, 45, 12, 34]
const b = a.reduce((acc, num) => Math.max(acc, num))

function getMin(arr){
    let min = arr[0];
    for (let i = 0; i < arr.length; i++){
      if(min > arr[i]){
        min = arr[i]
      }
    }
    return min
}
console.log(getMin(a));

let MultipleOfFive = []
function MulOFive(arr){
    // let mul = arr[0]
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] % 5 === 0){
            MultipleOfFive.push(arr[i])
        }
    }
}
MulOFive(a);
console.log(MultipleOfFive);



let c = []
if (b) {
    c.push(b)
}
console.log(c);

let carts = [
    { id: "2", quantity: 1 },
    { id: "4", quantity: 3 }
];

let data_id = "4";
let item = carts.find(item => item.id === data_id);
let index = carts.findIndex(item => item.id === data_id);

console.log(item);  // { id: "4", quantity: 3 }
console.log(index); // 1


const Setter = (function(){
let score = 0
return{
    getval : function(){
        console.log(score);
        
    },
    setval : function(value){
        score = value;
    }
}
})()

function GetDiscount(discount){
    return function(value){
        const price = value - value *(discount/100)
        return price;
    }
}
let Thirty = GetDiscount(30)
let twenty = GetDiscount(20)
console.log(Thirty(1200));
console.log(twenty(1200));


let P =[]
let id = 2
let objs = [
    {"id" : 1 , "quantity": 33},
    {"id" : 2 , "quantity": 44},
]
// console.log(objs[0]);

const p = objs.find(data => data.id === 2 )
console.log(p);


