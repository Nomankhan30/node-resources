The Path module is a built-in Node.js module that provides tools for handling and transforming file paths across different operating systems.

Since Windows uses backslashes (\) and POSIX systems (Linux, macOS) use forward slashes (/), the Path module helps write cross-platform code that works correctly on any system.

Absolute path = “full address of the file from the root of the drive (like c drive, e drive) or filesystem”

Relative path = “address from where I am currently standing”

.. means Go One Directory Up 

. means current folder

../../ means Go two directories up

.././ Same as ../

./../ Same as ../

path.join()
Joins all given path segments together using the platform-specific separator as a delimiter, then normalizes the resulting path.

Example: 1. path.join("/a/b/c", "../../")

Result: (new path after joining complete)

/a

Example: 2. path.join("/a/b/c", "../")

Result: (new path after joining complete)

/a/b

path.basename=last name before extension

__dirname gives the absolute path of the directory
in which the current file exists, excluding the file name itself.

__filename gives the absolute path of the current file, including the file name itself.
In short: it gives the complete absolute path of the file.

const path = require("path")
const fileName = "school/college/university/job"
const lastname = path.basename(fileName)
console.log("LAST PART==", lastname)

Implemeenting __filename and __dirname using ES module

In ESMODULE, fileURLToPath(import.meta.url) gives the full absolute path of the current executing file.

IN ESMODULE=fileURLToPath() from url + import.meta.url= __filename

IN ESMODULE=fileURLToPath() from url + import.meta.url + dirname() = __dirname

import path from "path"
import { fileURLToPath } from "url"
const __fileName = fileURLToPath(import.meta.url)
const __dirName = path.dirname(__fileName)
console.log("__fileName::", __fileName)
console.log("__dirName::", __dirName)

