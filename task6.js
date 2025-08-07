const details = [
  { name: "John", marks: 85 },
  { name: "Alice", marks: 90 }
]
let  personInfo = ''
for (i=0;i<details.length; i++){
 personInfo = details[i].name  + ' scored ' + details[i].marks;
 
}

console.log(personInfo)