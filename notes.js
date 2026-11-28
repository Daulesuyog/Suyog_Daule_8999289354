import fs from "fs";
import os from "os";
 
fs.writeFile("notes.txt", "Hello Suyog Daule here from fortune cloud!\n",function(err){
    if(err) throw err;
    console.log("File create");
});

const d = "Consistency is the key to business growth.\n"
fs.appendFile("notes.txt", d, function(err){
    if(err) throw err;
    console.log("File update");
})


fs.readFile("notes.txt", "utf-8", function(err, data){
    if(err) throw err;
    console.log(data);
});

fs.rename("notes.txt", "Notes.txt", function(err){
    if(err) throw err;
    console.log("Areee Vaa file name changed!");
});

// fs.unlink("Notes.txt", function(err){
//     if(err) throw err;
//     console.log("File deleted successfully!");
// });
console.log(os.totalmem() + " bytes.");