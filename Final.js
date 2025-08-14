/** Problem -01 ( Divide the Asset ) */
var area = 100;
//write your code here
var eachshare = area/2;
console.log(eachshare);


/** Problem -02 ( Cycle or Laptop ) */
var money = 80000;
//write your code here
if (money >=25000) {
    console.log("Laptop")
}else if  (money >=10000) {
    console.log("Cycle");
}else {
    console.log("Chocolate")
}


/** Problem -03 ( Medicine Planner ) */
var lastDay = 10;
//write your code here
for (var day = 1; day <= lastDay; day++) {
  if (day % 3 === 0) {
    console.log(day + " - medicine");
  } else {
    console.log(day + " - rest");
  }
}



//** Problem 04 - (Delete / Store) */
var fileName= "data.docxs";
//write your code here
if (fileName.startsWith("#") || fileName.endsWith(".pdf") || fileName.endsWith(".docx")) {
  console.log("Store");
} else {
  console.log("Delete");
}


/** Problem 05 - ( PH Email Generator )  */
var student= { name: "mewo" , roll: 99,department: "cse"  };
//write your code here
var email = student.name + student.roll + "." + student.department + "@ph.ac.bd";
console.log(email);


/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here
var finalSalary = startingSalary;
for (var i = 0; i < experience; i++) {
  finalSalary = finalSalary + (finalSalary * 0.05);
}
console.log(finalSalary.toFixed(2));