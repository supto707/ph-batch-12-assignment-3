/** Problem -01 ( Divide the Asset ) */
var area = 800;
//write your code here

var brother = 2; 


var jomi_pabe = area / brother

console.log("proti vai jomi pabe" , jomi_pabe)







/** Problem -02 ( Cycle or Laptop ) */
var money = 10000;
//write your code here


var cycle = "Tumi Cycle paba"
var laptop = "Tumi Laptop Paba"
var shantona_prize = "Tumi chocolate paba"

if(money >= 25000){
    console.log(laptop)
}
else if(money >= 10000){
    console.log(cycle)
}
else{
    console.log(shantona_prize)
}




/** Problem -03 ( Medicine Planner ) */
var lastDay = 11 ;
//write your code here
for(var i = 1 ; i <= lastDay; i++){
    if(i % 3 === 0) {
        console.log(i , "medicine")
    }
    else{
        console.log(i , "rest")
    }
}




/** Problem 04 - (Delete / Store) */
var fileName= "pdfData.jpg";
//write your code here

var store = "Store"
var Delete = "Delete"


if(fileName.startsWith("#")){
    console.log(store)
    }
else if(fileName.endsWith(".pdf")) {
        console.log(store)

    }

    else if(fileName.endsWith(".docx")){
        console.log(store)
    }
    else{
        console.log(Delete)
    }



    /** Problem 05 - ( PH Email Generator )  */
var student= { name: "jhanku" , roll: 1014 ,department: "cse" };
//write your code here


var university_code = "@ph.ac.bd"

var email = student.name + student.roll +"." + university_code

console.log(email)





/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

for(var i = 1 ; i <= experience; i++){
     startingSalary =  startingSalary * 1.05
    }
    
    console.log(startingSalary.toFixed(2))















