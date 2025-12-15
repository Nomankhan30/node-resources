// implemeenting __filename and __dirname using
// ES module
// In ESMODULE, fileURLToPath(import.meta.url) gives the full absolute filesystem path of the current executing file.
//IN ESMODULE=fileURLToPath() from url + import.meta.url=
//IN ESMODULE=fileURLToPath() from url + import.meta.url=
import path from "path"
import { fileURLToPath } from "url"
const __fileName = fileURLToPath(import.meta.url)
const __dirName = path.dirname(__fileName)
console.log("__fileName::", __fileName)
console.log("__dirName::", __dirName)
const p = path.join("/myname", "/is", "khan")
console.log(p)
console.log("RESOLVED PATH", path.resolve('file.txt'));
// 2. Resolve with multiple segments
console.log("\n")
console.log(path.resolve('/users', 'docs', 'file.txt'));


console.log(path.relative('/users/docs/file1.txt', '/users/docs/file2.txt'));
const from = "Projects/node-practice/01_path_module";
// const to = "E:/Projects/node-practice/uploads";
const to = "uploads"

console.log("CHECKING::", path.relative(from, to));
console.log(path.resolve('', '/tmp/file/', ''));
console.log("$$$$$$$")
console.log(path.resolve('', 'foo', '', 'bar'))
console.log(path.resolve('/bar', '/faroo'))
