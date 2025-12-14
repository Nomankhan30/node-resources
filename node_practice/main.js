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

