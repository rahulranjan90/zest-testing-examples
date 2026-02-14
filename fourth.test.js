
let name="Rahul"
let animals=["lion","zebra","tiger"];
let b="";
test("string checker",()=>{
    expect(name).toMatch(/rahul/i);//i is used uppercase,lowercase 
    expect(animals).toContain("Tiger");
})
test('object assignment', () => {
  const data = {one: 1};
  data['two'] = 2;
  expect(data).toEqual({one: 1, two: 2});
});

//falsy value="",0,undefined,null
expect("should check truthy value", ()=>{
expect(a).toBeFalse();
});


function check(){
    throw new error("fatal error");//how to test this
}

expect("check function error handling",()=>{
    expect(check).toThrow();
    expect(check).toThrow("fatal error");
     expect(check).toThrow(/fata/i);//ignore string is in upperor lowercase then /fatal/i
})