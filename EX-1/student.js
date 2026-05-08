const fs = require("fs") ;
const filePath = "./hello.txt";

// Write to a file (synchronously)
fs.writeFileSync(filePath, "Hello, Node.js beginner!");

// Read the file (synchronously)
const content = fs.readFileSync(filePath, "utf8");
console.log("File content:", content);


//convert to the async version
async function writeToFile(){
    await fs.promises.writeFile(filePath, "Hello, Node.js beginner!");
}
async function readFromFile(){
    const content = await fs.promises.readFile(filePath, "utf8");
    console.log("File content:", content);
}

async function main(){
 await writeToFile();
 await readFromFile();
}
main();
