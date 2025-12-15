OUTPUT:
CHECKING:: ..\..\..\uploads

What Node ACTUALLY does internally
Step 1: to is relative
to = "uploads"


Relative paths are resolved against process.cwd():

CWD = C:\Users\User\Desktop\react_projects\node_practice


So Node sees to as:

C:\Users\User\Desktop\react_projects\node_practice\uploads

Step 2: from is ALSO relative
from = "Projects/node-practice/01_path_module"


So Node resolves it like:

C:\Users\User\Desktop\react_projects\node_practice\Projects\node-practice\01_path_module

Step 3: path.relative(from, to)

Now Node asks:

“How do I go from
...Projects\node-practice\01_path_module
to
...\node_practice\uploads?”

Answer:

..\..\..\uploads


Meaning:

Go up 3 folders

Then go into uploads