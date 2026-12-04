var student = {
name : "David Rayy",
sclass : "VI",
rollno : 12
};

delete student.rollno;
const stu = Object.values(student);
console.log(stu);