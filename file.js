import http from 'http';
import fs from 'fs';

const server = http.createServer(function (req, res) {
  res.write('Hello Good Evening\n');
  res.end();
  const data = 'hello my name is Nodejs';
  fs.writeFile('file.txt', data, function (err) {
    if (err) throw err;
    console.log('File Created Successfully');
  });
});
server.listen(3000, function () {
  console.log('Server is running at http://localhost:3000/');
});


const d="hello how are you?"
fs.appendFile('file2.txt',d, function (err) {
if (err) throw err;
console.log("File updated successfully!");
});


