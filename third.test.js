
let numbers=[1,2,3];

function add(x,y){
    return x+y;
}

test.each(numbers)("First testing- add 2 %i",(myNum)=>{
    expect(add(2, myNum)).toBe(myNum + 2);


})