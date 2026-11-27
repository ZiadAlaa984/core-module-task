const Path = require("path");
const fs = require("fs");
const EventEmitter = require('events');
const os = require('os');
const fsPromises = require("fs/promises");

const Event = new EventEmitter();
// * Write a function that logs the current file path and directory
// const pathDetails = (pathUrl)=>{
//     const path = Path.resolve(pathUrl);
//       console.log({File: path, Dir: Path.dirname(path)});
      
// }
// pathDetails("test.txt");


// * Write a function that takes a file path and returns its file name

// const fileName = (filePath) => Path.basename(Path.resolve(filePath));
// console.log(fileName(" /user/files/report.pdf"))
    

// * Write a function that builds a path from an object

// const buildPath = (obj) => Path.format(obj);
// console.log(buildPath({ dir:"/folder", name:"app", ext:".js"}));

// * Write a function that returns the file extension from a given file path
// const fileExtension = (path)=> Path.extname(Path.resolve(path));
// console.log(fileExtension("/docs/readme.md"));

// * Write a function that parses a given path and returns its name and ext

// const parsePath = (path)=> Path.parse(Path.resolve(path));
// console.log(parsePath("/home/app/main.js"));

// * Write a function that checks whether a given path is absolute

// const checkAbsolutePath = (path)=> Path.isAbsolute(path);
// console.log(checkAbsolutePath("/home/user/file.txt"));

// * Write a function that joins multiple segments 

// const joinMultiple = (...paths) => Path.join(...paths);
// console.log(joinMultiple("src","components", "App.js"));
 
// * Write a function that resolves a relative path to an absolute one

// const changeRelativeToAbsolute = (path) => Path.resolve(path);
// console.log(changeRelativeToAbsolute("/index.js"));

// * Write a function that joins two paths.

// const joinPathFn = (path1,path2) => Path.join(path1,path2);
// console.log(joinPathFn("/folder1", "folder2/file.txt"));

// * Write a function that deletes a file asynchronously

// const deleteFile = async (path) => {
//     const filePath = Path.resolve(path);

//     try {
//         await fsPromises.unlink(filePath);

//         console.log(`The ${path} is deleted.`);
//     } catch (error) {
//         console.log(error);
//     }
// };

// deleteFile("test.txt");

// * Write a function that creates a folder synchronously

// const createFolder = async (nameFolder)=> {
//     try {
//         await fsPromises.mkdir(nameFolder);
//         console.log("folder created Success");
        
//     } catch (error) {
//         console.log(error);
//     }
// }
// createFolder("test");

// * Create an event emitter that listens for a "start" event and logs a welcome message

// Event.on("start",()=> console.log("Welcome event triggered!"));
// Event.emit("start");

//  * Emit a custom "login" event with a username parameter

// Event.on("login",name => console.log(`User logged in: ${name}`));
// Event.emit("login","ziad");

// *  Read a file synchronously and log its contents

// const readFile = async (filePath) => {
//     try {
//         const result = await fsPromises.readFile(Path.resolve(filePath)) ;
//         console.log(`the file content => ${result}`);

//     } catch (error) {
//         console.log(error);
//     }
// }
// readFile("./notes.txt")

// * Write asynchronously to a file

// const writeInFile = async (filePath,content) => {
//     try {
//         await fsPromises.writeFile(Path.resolve(filePath),content) ;
//         console.log(`write content in file success `);

//     } catch (error) {
//         console.log(error);
//     }
// }
// writeInFile("./notes.txt","Async save")

// * Check if a directory exists.

// const checkDirExist = async (filePath) => {
//     try {
//         await fsPromises.access(Path.resolve(filePath));
//         return true;
//     } catch (error) {
//         return false;
//     }
// };

// checkDirExist("./notes.txt").then(console.log);

//  * Write a function that returns the OS platform and CPU architecture

// const getPlatformAndCpu = ()=> {
//     return {
//         Platform: os.platform(), Arch: process.arch
//     }
// }
// console.log(getPlatformAndCpu());

//  * Use a readable stream to read a file in chunks and log each chunk

// const readFileStream = (filePath)=>{
//     const path = Path.resolve(filePath)
//     const readStream = fs.createReadStream(path, 'utf8');

//     readStream.on("data", (chunk) => {
//         console.log(chunk.toString());
//     })

//     readStream.on('error', (err) => {
//     console.error('Error reading file:', err);
//     });

// }

// readFileStream('./big.txt')

// * Use readable and writable streams to copy content from one file to another.

// const copyContentStream = (file1,file2)=>{
//         const path1 = Path.resolve(file1)
//         const path2 = Path.resolve(file2)
//         const readStream = fs.createReadStream(path1, 'utf8');
//         const writeStream = fs.createWriteStream(path2, 'utf8');

//     readStream.on("data", (chunk) => {
//         console.log(chunk.toString());
//          writeStream.write(chunk);
//          console.log("copyContentStream success");
         
//     })

   

//     writeStream.on('error', (err) => {
//     console.error('Error writing file:', err);
//     });
//     readStream.on('error', (err) => {
//     console.error('Error reading file:', err);
//     });

// }
// copyContentStream("./source.txt", "./dest.txt")

