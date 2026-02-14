
let myVal=1
function add(x,y){
    return x+y;
}
beforeEach(()=>{
    console.log("before anything");
    val=10;
   
})
afterEach(()=>{
    console.log("after anything");
})
beforeAll(()=>{
    console.log("before all test case single time ");
     users= [];
})
afterAll(()=>{
    console.log("after all test case single time ");
})
test("First Test test",()=>{
    expect(3*3).toBe(9);
    console.log("first case");
   
})
test("scond test",()=>{
    let myVal=3;
    expect(myVal).toBe(3);
    expect(add(2,3)).toBe(5);
})

test("should add a user",()=>{
    users.push("Ajay").toContain("Aajay");
})

test("shoud notretain previous users",()=>{
    expect(users.legth).toBe(0);
})

