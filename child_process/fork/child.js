process.on("message",(data) =>{
    console.log("message from parent");
});

process.send("hello from child process")
