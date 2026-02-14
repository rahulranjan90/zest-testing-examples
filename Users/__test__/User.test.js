
//global time fr all test caes if the test cases will not run under 5sec thi will be marked failed
jest.setTimeout(5000);

describe("user test cases",()=>{

//if this test case will not run in 5sec then it will be marked failed
    test.only("users time iftest",()=>{

    expect(2+2).toBe(4);
},5000);

//only this test case will run skip will skip that test case
    test.only("users test",()=>{

    expect(2+2).toBe(4);
})

test.skip("second",()=>{

    expect(2+2).toBe(4);

})

test("Third",()=>{

    expect(2+2).toBe(4);
})

})
