// path.basename=last name before extension
// import path from "path"
const path = require("path")
const fileName = "school/college/university/job"
const lastname = path.basename(fileName)
console.log("LAST NAME==", lastname)

// __dirName and __fileName
// __DIRNAME AND __FILENAME NOT AVAILABLE IN ES MODULE.
/*__dirname gives the absolute path of the directory
in which the current file exists, excluding the file name itself.
__filename gives the absolute path of the current file, including the file name itself.
In short: it gives the complete absolute path of the file
*/
console.log("Current dirName", __dirname)
console.log("Current File Name", __filename)
