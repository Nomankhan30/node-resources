import { fileURLToPath } from "url"
import path from "path"
const fileName = fileURLToPath(import.meta.url)
const dirName = path.dirname(fileName)
//GO ONE DIRECTORY UP
const joinedPath = path.join(dirName, "..", "uploads")
console.log("filename::", fileName)
console.log("filename::", dirName)
//Get Absolute Path of uploads folder
console.log("joinedPath", joinedPath)
