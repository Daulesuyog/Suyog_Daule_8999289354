console. log("start")
setTimeout(()=>{
console.log("Hello jii")
console. log("Good Afternoon")
console. log("Have a nice evening")
},3000)
console.log("end")

import http from "http";
import fs from "fs";

http.createServer(function(req,res){
fs.readFile("file2.txt", (err,data)=>{
if(err) {console.log(err); return;}
console.log(data.toString());
res.end(data.toString());

});
}).listen(5000, () => {
    console.log("Server running on port 5000")
});