//1.What is the Node.js Event Loop?

//  The Node.js Event Loop is a mechanism that allows Node.js
//  to handle asynchronous operations without blocking the main JavaScript thread
//  It continuously checks for completed asynchronous operations
//  and executes their callbacks on the main thread when they are ready.
//  fs.readFile("file.txt", (err, data) => {
//     console.log("File read successfully");
//  });
//  console.log("Hello");


//2. What is Libuv and What Role Does It Play in Node.js?

// Libuv is a library used by Node.js to handle asynchronous operations
// without making the main JavaScript thread wait for them to finish
// It provides the Event Loop and Thread Pool
// allowing Node.js to handle operations in the background
// while the main JavaScript thread continues executing


// 3. How Does Node.js Handle Asynchronous Operations Under the Hood?

// Node.js uses the Event Loop and Libuv to handle asynchronous operations
// When an operation takes time Node.js does not make the main JavaScript
// thread wait for it to finish The operation is handled by Libuv
// or the Operating System and when it finishes the Event Loop
// executes its callback on the main JavaScript thread



// 4. What is the Difference Between the Call Stack, Event Queue, and Event Loop?

// Call Stack: It keeps track of the JavaScript functions that are currently executing
// Event Queue: It stores callbacks of asynchronous operations that are ready to be executed
// Event Loop: It checks whether the Call Stack is empty and moves ready callbacks
// from the Event Queue to the Call Stack to be executed


// 5. What is the Node.js Thread Pool and How to Set the Thread Pool Size?

// The Thread Pool is a group of worker threads provided by Libuv
// to handle some time consuming asynchronous operations in the background
// such as file system, cryptography and compression operations
// The Thread Pool size can be set using the UV_THREADPOOL_SIZE
// environment variable


// 6. How Does Node.js Handle Blocking and Non-Blocking Code Execution?

// Node.js executes JavaScript on the main thread
// For blocking operations the main thread waits until the operation finishes
// For non-blocking operations(async) Node.js sends the operation to Libuv or the OS
// to be handled in the background allowing the main thread to continue executing
// When the operation finishes the Event Loop makes its callback ready
// to be executed on the main JavaScript thread


const express = require('express');
const fs= require('node:fs');
const app = express();
app.use(express.json());
//Q1
app.post('/user',(req,res)=>{

    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    let exist =users.find((user)=>{return user.email=== req.body.email});
    if(exist)
    {
         return res.status(409).json({"message":"Email already exists"});
    }

    users.push(req.body);
    fs.writeFileSync('D:\\Route_Node_js\\Express\\users.json',JSON.stringify(users),'utf8');
    res.status(201).json({"message":"User added successfully"});
});



//Q2
app.patch('/user/:id',(req,res)=>{
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    let id = Number(req.params.id);
    let exist=users.find((user)=>{return user.id=== id});
    if(!exist)
    {
      return  res.status(404).json({"message":"User ID not found"});
    }
    let emailExist = null;
    if (req.body.email !== undefined)  {
        emailExist = users.find(user =>
            user.email === req.body.email &&
            user.id !== id
        );

        if (emailExist) {
            return res.status(409).json({
                message: "Email already exists"
            });
        }
    }
    Object.assign(exist,req.body);////////////////////////////////////////////////////////////////object .assign(users,exixt)
    fs.writeFileSync('D:\\Route_Node_js\\Express\\users.json',JSON.stringify(users),'utf8');
    res.status(200).json({"message":`User ${Object.keys(req.body)} updated successfully`});
})


//Q3
app.delete('/user{/:id}',(req,res)=>{
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    let id = Number(req.params.id||req.body.id);
    let exist=users.findIndex((user)=>{return user.id === id});
    if(exist<0)
    {
        return res.status(404).json({"message":"User ID not found"});
    }
    users.splice(exist,1);
    fs.writeFileSync('D:\\Route_Node_js\\Express\\users.json',JSON.stringify(users),'utf8');
    res.status(200).json({"message":`User deleted successfully`});
});


//Q4
app.get('/user/getByName',(req,res)=>{
    let name=req.query.name;
    if (!name) {
        return res.status(400).json({
            message: "Name is required"
        });
    }
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    let user=users.find((user)=>{return user.name===name});
    if(!user)
    {
      return  res.status(404).json({"message":"User name not found"});
    }
    res.status(200).json(user);
})


//Q5
app.get('/user',(req,res)=>{
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    res.status(200).json(users);
});


//Q6
app.get('/user/filter',(req,res)=>{
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
    let minAge = Number(req.query.minAge);
    let filtered=users.filter((user)=>{return user.age>=minAge});
    if(filtered.length === 0)
    {
     return   res.status(404).json({"message":"No user found"});
    }
    res.status(200).json(filtered);
});


//Q7
app.get('/user/:id',(req,res)=>{
    let users=JSON.parse(fs.readFileSync('D:\\Route_Node_js\\Express\\users.json','utf8'));
let id = Number(req.params.id);
let exist=users.find((user)=>{return user.id=== id});
if(!exist)
{
    return res.status(404).json({"message":"User ID not found"});
}
res.status(200).json(exist);
})
app.all('{/*dummy}',(req,res,next)=>{
    res.status(404).json({"message":` ${req.method}  ${req.url} Invalid `});
})
app.listen(3000);

