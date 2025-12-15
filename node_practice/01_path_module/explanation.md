The Path module is a built-in Node.js module that provides tools for handling and transforming file paths across different operating systems.

Since Windows uses backslashes (\) and POSIX systems (Linux, macOS) use forward slashes (/), the Path module helps write cross-platform code that works correctly on any system.

Absolute path = “full address of the file from the root of the drive (like c drive, e drive) or filesystem”

Relative path = “address from where I am currently standing”

The current working directory (CWD) aka PWD is the folder from which you ran the node command.(node filename.js)

A relative path specifies a file or directory location relative to the current working directory, not from the filesystem root/drive.

path.relative(from, to) returns the relative path you need to go from one absolute path (from) to another (to). In short, gives the difference between 2 paths.

In other words, path.relative(from, to) returns the relative path required to navigate from the from path to the to path.

Relative path: depends on where you currently are (CWD)

Basic example
import path from "path";

const from = "E:/Projects/node-practice";
const to   = "E:/Projects/node-practice/uploads/image.png";

console.log(path.relative(from, to));

Output:
uploads/image.png


Meaning:

From node-practice, go into uploads/image.png

Example with .. (going up)
const from = "E:/Projects/node-practice/01_path_module";
const to   = "E:/Projects/node-practice/uploads";

console.log(path.relative(from, to));

Output:
../uploads

Meaning:

From 01_path_module, go up one level, then into uploads

It does NOT check filesystem

Rather, It does string-based path calculation

Folder may or may not exist

Output is always a relative path. Never absolute.

Both paths should be absolute, if relative path given

then node by default fallbacks to cwd + given relative path (/ is obvious).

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

Implementing __filename and __dirname using ES module

In ESMODULE, fileURLToPath(import.meta.url) gives the full absolute path of the current executing file.

IN ESMODULE=fileURLToPath() from url + import.meta.url= __filename

IN ESMODULE=fileURLToPath() from url + import.meta.url + dirname() = __dirname

import path from "path"
import { fileURLToPath } from "url"
const __fileName = fileURLToPath(import.meta.url)
const __dirName = path.dirname(__fileName)
console.log("__fileName::", __fileName)
console.log("__dirName::", __dirName)

#RESOLVING PATH
Taking a relative or messy path and turning it into a full absolute path that the system can follow unambiguously.

In Node.js (and most programming contexts) “resolving a path” specifically means turning a relative (or messy) path into an absolute path.

path.resolve() takes one or more path segments and returns an absolute path.

The path.resolve() method resolves a sequence of paths or path segments into an absolute path.

Point 1: “The given sequence of paths is processed from right to left, with each subsequent path prepended until an absolute path is constructed.”

path.resolve() starts from the last argument (rightmost).

It prepends the next segment on the left, step by step. (front side append)

This continues until it either:

Hits an absolute path (which stops prepending), or

Runs out of segments (in which case it uses CWD).

Example:

path.resolve('foo', 'bar', 'baz')


Start: 'baz' → relative

Prepend 'bar' → 'bar/baz'

Prepend 'foo' → 'foo/bar/baz'

No absolute path yet → prepend CWD → CWD/foo/bar/baz 
If, after processing all given path segments, an absolute path has not yet been generated, the current working directory is used.

If no path segments are passed, path.resolve() will return the absolute path of the current working directory.

Point 2: “For instance, given the sequence of path segments: /foo, /bar, baz, calling path.resolve('/foo', '/bar', 'baz') would return /bar/baz because 'baz' is not an absolute path but '/bar' + '/' + 'baz' is.”

Right-to-left:

Start with 'baz' → relative

Prepend '/bar' → absolute found! → now path = /bar/baz

Prepend '/foo' → ignored because /bar is already absolute.

Once absolute is found, it no longer goes to see remaining path.

Important clarification:

Once an absolute path is found during right-to-left processing, everything else to the left is ignored.

Point 3: “If, after processing all given path segments, an absolute path has not yet been generated, the current working directory is used.”

Example:

path.resolve('foo', 'bar') 


Neither 'foo' nor 'bar' is absolute.

So Node prepends CWD → /current/working/directory/foo/bar

CWD = process.cwd()

Point 4: “Zero-length path segments are ignored.”

If any segment is an empty string '', it is skipped.

Example:

path.resolve('', 'foo', '', 'bar')

bar is relative, it goes forward for searching.

Skipped:""

foo is also relative, so it also prepended, absolute path is not found yet. 

Skipped: ''

All paths are checked but No ABSOLUTE PATH is generated so absolute path from cwd is returned with the prepended path as absolute path

Resolved as: CWD/foo/bar

Empty segments are literally skipped — they have no effect.

#path.normalize()

path.normalize() cleans up a path string by resolving . and .., removing duplicate separators, and fixing platform-specific separators without making the path absolute.

It cleans a path so it follows standard path rules.Does nothing else. Just clean unnecessary things out of path.

When should you use normalize()?

When:

you get paths from user input

config files

env variables

URLs converted to paths

What it does NOT do (important)

❌ Does not check if path exists

❌ Does not access filesystem

❌ Does not resolve relative → absolute

❌ Does not prevent directory traversal by itself

It only cleans path.

What kind of “cleaning”?
1️⃣ Removes extra slashes
path.normalize("uploads///images////file.png");


Result:

uploads/images/file.png

2️⃣ Resolves . (current folder)
path.normalize("src/./utils/file.js");

It starts checking from left to right.

Break it into segments

The string:

src/./utils/file.js


is read as segments:

[src] / [.] / [utils] / [file.js]


/ = separator between folders

. = a folder name meaning “current directory”

What "." actually means

. = “stay in the same directory”

So:

src/.   → src

It changes nothing.

SO START READING FROM LEFT TO RIGHT:

src/./utils/file.js

Go into src-> . (remain in that directory)-> from there go into utils -> from there go into file.js

normalize() normalizes the path by removing unnecesary things like here "." was unnecessary.It does not convert any path or resolve any path.

Result:

src/utils/file.js


(. means “stay here” → useless → removed)

3️⃣ Resolves .. (go back)
path.normalize("src/utils/../file.js");

Go into src-> from there go into -> utils -> GO ONE DIRECTORY UP FROM UTILS

SO WE ARE BACK AGAIN AT src. From there go into file.js

Result:

src/file.js

So normalize() normalized the complex written path. Though, that path was also correct but was expressed
in a complicated way.

4️⃣ Fixes slashes for your OS

On Windows:

path.normalize("src/images/photo.png");


Result:

src\images\photo.png

One-sentence memory hook 🧠

Normalize cleans. Resolve locates. Join builds. Relative compares.

#What is Directory Traversal?

Directory Traversal, also known as Path Traversal, is a type of web security vulnerability that allows an attacker to access files and directories that are stored outside the intended web root directory.

It is a serious vulnerability because it can lead to the exposure of sensitive data like configuration files, source code, and user credentials.

Here is a breakdown of what Directory Traversal is, how it works, and how it is prevented:

1. 🔍 How Directory Traversal Works
This attack exploits flaws in the application's file input validation logic. When a web application needs to read a local file (for example, to display an image or serve a document), it often takes the filename as user input.

The attack relies on using special sequences of characters that navigate up the directory structure:

The Attack Payload: ../
The key sequence used by an attacker is ../ (dot-dot-slash). In Unix/Linux and Windows file systems, ../ represents the parent directory.


If you are in /var/www/html/images/ and you use ../, you move to /var/www/html/.

If you string them together, you can move far up the file system.

How It Works
Normal File Access
User requests:
GET /api/files/document.pdf

App serves from:
/var/www/app/uploads/documents/document.pdf

✅ File is safely inside /uploads/documents/
Directory Traversal Attack
Attacker requests:
GET /api/files/../../../../../../etc/passwd

App processes:
/var/www/app/uploads/documents/../../../../../../etc/passwd
                                                ↑
                                        Goes UP multiple levels!

Final path becomes:
/etc/passwd   ← System password file!

❌ Attacker accessed sensitive system file! 

🛡️ Prevention Strategies
The only reliable way to prevent Directory Traversal is to strictly validate user input and avoid using untrusted input directly in file system operations.

A. Input Validation and Sanitization (The Best Defense)
Canonicalization and Validation: Before using the input, the application should resolve or "canonicalize" the path (removing sequences like ../ and ./) and then verify that the resulting path is still inside the expected, safe directory.

Allow-List: If possible, do not accept a file path from the user at all. Instead, accept a simple identifier (e.g., doc_id=5) and use a lookup table on the server to retrieve the actual, validated file path.

Block Traversal Sequences: Reject any input containing ../, ..\\, %2e%2e%2f (URL encoded variations), or any variation that navigates up the hierarchy.

B. Operating System Controls
Least Privilege: Run the web application process with the minimum necessary user privileges. If an attacker gains access, they should not have permission to read system files like /etc/shadow or other users' files.

Chroot Jails: Use techniques like chroot (change root) or containerization (Docker, Kubernetes) to limit the file system visibility of the web application. The application will only be able to see files within its designated "jail" or container, preventing access to the underlying operating system files.

A chroot jail is a way to change the apparent root directory (/) for a running process and its children.

When a program is running inside a chroot jail, it can only access files and directories located within that designated directory (the "jail"). To the running program, the top of the jail directory is the entire file system.

If the child (the program) tries to leave the yard (the chroot directory), the operating system (the fence) prevents it. The child cannot access the street or neighboring houses (the sensitive system files).

💡 How Chroot Prevents Directory Traversal
Recall the Directory Traversal attack: an attacker uses ../../ to navigate up the directory tree toward the true system root (/).

When a process is jailed:

The operating system tells the program that the directory it started in (e.g., /home/app/) is the new root directory (/).

If the attacker tries to use ../, they will only move to the top of the jail directory.

Since there is nothing above the root directory in any file system, they cannot use ../ to escape the jail and access the actual operating system's files.

No matter how many ../ sequences the attacker sends, they can never move higher than the false root set by chroot.

📝 Chroot in Practice
The Unix command used to set this up is also called chroot:

Bash
chroot /path/to/jail/directory

In modern computing, technologies like Docker and Kubernetes have largely replaced manual chroot setup. Containers automatically provide strong process isolation, limiting the application's view of the file system to just what's inside the container—this achieves the same goal as a chroot jail, but much more safely and flexibly.

#ANOTHER PREVENTION METHOD:

Path Normalization (Best)
const path = require('path');

const baseDir = '/var/www/uploads/';
const userInput = '../../etc/passwd';

// Normalize the path
const fullPath = path.normalize(path.join(baseDir, userInput));

// Check if it's still within base directory
if (!fullPath.startsWith(baseDir)) {
  // ✅ BLOCKED
  console.log('Path traversal attempt detected!');
}

Real Examples
Example 1: Web Server File Download

Vulnerable Code

const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.get('/download/:filename', (req, res) => {
  const file = req.params.filename;
  
  // ❌ VULNERABLE - No validation!
  const filepath = '/var/www/uploads/' + file;
  
  res.download(filepath);
});

// Usage:
// GET /download/invoice.pdf          ✅ OK
// GET /download/../../etc/passwd     ❌ EXPLOITED!
// GET /download/../../../../etc/shadow
// GET /download/../../../.env        (gets your secrets!)

Secure Code

const express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.get('/download/:filename', (req, res) => {
  const file = req.params.filename;
  const uploadDir = '/var/www/uploads/';
  
  // ✅ SECURE - Normalize path
  const filepath = path.resolve(uploadDir, file);
  
  // ✅ SECURE - Check if resolved path is still in uploads directory
  if (!filepath.startsWith(uploadDir)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  // ✅ SECURE - Check if file exists and is a file
  if (!fs.existsSync(filepath) || !fs.statSync(filepath).isFile()) {
    return res.status(404).json({ error: 'File not found' });
  }
  
  res.download(filepath);
});

// Now:
// GET /download/invoice.pdf          ✅ OK - Works
// GET /download/../../etc/passwd     ✅ BLOCKED!
// GET /download/../../../.env        ✅ BLOCKED!

Example 2: Static File Server

Vulnerable

const express = require('express');
const app = express();

app.get('/assets/:file', (req, res) => {
  
  // ❌ VULNERABLE
  const file = req.params.file;
  res.sendFile(`./public/assets/${file}`);
});

// Attacker accesses:
// GET /assets/../../../../etc/passwd
Secure
javascriptconst express = require('express');
const app = express();
const path = require('path');
const fs = require('fs');

app.get('/assets/:file', (req, res) => {
  const file = req.params.file;
  const assetsDir = path.resolve('./public/assets');
  
  // ✅ Resolve to absolute path
  const filepath = path.resolve(assetsDir, file);
  
  // ✅ Check it's within allowed directory
  if (!filepath.startsWith(assetsDir)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  
  // ✅ Use sendFile with safe path
  res.sendFile(filepath);
});

Example 3: Template Rendering

 ❌ VULNERABLE
app.get('/template/:name', (req, res) => {
  const templateName = req.params.name;
  res.render(`./templates/${templateName}`);
});

// Attacker requests:
// GET /template/../../.env
// GET /template/../../../config/database.js

 ✅ SECURE
const allowedTemplates = [
  'home',
  'about',
  'contact',
  'dashboard'
];

app.get('/template/:name', (req, res) => {
  const templateName = req.params.name;
  
  // ✅ Whitelist approach
  if (!allowedTemplates.includes(templateName)) {
    return res.status(403).json({ error: 'Template not found' });
  }
  
  res.render(`./templates/${templateName}`);
});

Example 4: Image Upload

Vulnerable

// ❌ VULNERABLE
app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  
  // User sends: "../../config.js" as filename
  const filepath = `./uploads/${filename}`;
  
  fs.writeFileSync(filepath, req.file.buffer);
  res.json({ success: true });
});

SECURE

// ✅ SECURE
app.post('/upload', (req, res) => {
  const filename = req.body.filename;
  const uploadDir = path.resolve('./uploads');
  
  // ✅ Generate safe filename
  const safeFilename = path.basename(filename);
  
  // ✅ Or use random name
  const randomName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  
  // ✅ Resolve and check
  const filepath = path.resolve(uploadDir, randomName);
  
  if (!filepath.startsWith(uploadDir)) {
    return res.status(403).json({ error: 'Invalid upload path' });
  }
  
  fs.writeFileSync(filepath, req.file.buffer);
  res.json({ success: true });
});

Security Best Practices:

Always validate and sanitize user-provided paths
Use path.normalize() to prevent directory traversal
Implement proper file type validation
Set appropriate file permissions
Use the principle of least privilege
Consider using a security linter like eslint-plugin-security

Cross-Platform Tips:

Always use path.join() instead of string concatenation
Use path.sep when you need the platform-specific separator
Handle case sensitivity differences (Windows is case-insensitive)
Be aware of path length limitations on different platforms
Test your application on all target platforms