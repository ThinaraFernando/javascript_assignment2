//Exercise1
let mark=Number(prompt("Enter the Mark:"))
if (mark>90) {
    console.log("Grade A");
}else if(mark>80){
    console.log("Grade B")
}else{
    console.log("Grade C")
}

//Exercise 2
let output="";
for (let i = 1; i < =10; i++) {
    output+="2";
    console.log(output);
    
}

//Exercise3
let a=0,b=1;
for(let i=1;i<=5;i++){
    console.log(a)
    let temp=a+b;
    a=b;
    b=temp;
}