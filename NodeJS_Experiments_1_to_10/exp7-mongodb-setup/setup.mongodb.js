// Run these commands in mongosh (not with node).
use studentDB

db.createCollection("students")

db.students.insertMany([
  { name: "Asha", age: 21, course: "BCA" },
  { name: "Ravi", age: 22, course: "BCA" },
  { name: "Neha", age: 19, course: "BBA" },
  { name: "Aman", age: 23, course: "BCA" },
  { name: "Priya", age: 20, course: "BBA" }
])

db.students.find()
