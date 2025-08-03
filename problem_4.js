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


