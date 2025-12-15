Exercise 1: Build paths to your project folders

Task: Print absolute paths to these folders inside your project:

uploads

data

logs

Make sure you have made these folders inside your project.

Exercise 2: Understanding path.relative() with Relative vs Absolute Paths. Predict The Output

import path from "path";

const from = "E:/Projects/node-practice/01_path_module";
const to = "uploads"; // relative path

console.log(path.relative(from, to));

Exercise 3: Predict The Output=??

import path from "path";

const from = "Projects/node-practice/01_path_module"; //relative path
const to = "uploads"; // relative path

console.log(path.relative(from, to));
