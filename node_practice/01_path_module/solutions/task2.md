Output is
C:\Users\User\Desktop\react_projects\node_practice\uploads

Step-by-step reasoning

to = "uploads" is a relative path

Node resolves relative paths against process.cwd()

In your case, CWD = C:\Users\User\Desktop\react_projects\node_practice

path.relative(from, to) computes how to get from "from" to "to"

Since from = "E:/Projects/node-practice/01_path_module" (or similar path)

to resolved to C:\Users\User\Desktop\react_projects\node_practice\uploads

path.relative() returns the absolute path of to because it’s not an absolute path yet? Actually, Node prints the full path if the relative path resolves outside the drive root.

#Key takeaway

Relative paths depend on process.cwd()

If you want predictable relative path from from to to, always make both absolute.