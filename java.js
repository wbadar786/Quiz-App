let Quizz =[
    {question:"what is the full form of HTML?",
      options:  ["Hyper text mark","Hyper text marks","Hyper text markup language"],
        answer:"Hyper text markup language"
    },
    {question:"css kis liay use hota ha",
        options: ["website ky liay ","data basebnay ky liay","server bnany ky liay"],
    answer:"website ky liay" },
    {question:"Javascript kiya ha",
        options : ["programm language","database","operating system"],
        answer: "programm language"
    },
    {question:"DOM ka full form kiya ha?",
        options:["data obect model","docoument object model","dry object model"],
        answer:"docoument object model"
    },
    {question:"website ko responsive bnay ky liay kiya use hota ha",
        options:["css media query","HTML tag","javascript"],
        answer:"HTML tag"
    },
];
let index =0;
let score=0;
let question = document.getElementById("question");
let option = document.querySelectorAll(".option");
 let reult = document.getElementById("result");
 let Next = document.getElementById("next");
 
 
 function showquestion(){
    question.innerText = Quizz[index].question;
    option.forEach((btn,i)=>{
    btn.innerText=Quizz[index].options[i];
 }); 
 };
 option.forEach((btn)=>{
btn.addEventListener(("click"),function(){
    if(btn.innerText===Quizz[index].answer){score++;
        result.innerText="✔correct";
        result.style.color="white"
        result.style.borderRadius="8px"
        result.style.backgroundColor="green"
    }else{
        result.innerText="❌wrong";
        result.style.color="white"
        result.style.borderRadius="8px"
        result.style.backgroundColor="red"
    };
});
 });
 
    function showres(){
    let per=(score/Quizz.length)*100;
    if(per>=50){
        result.innerHTML="Congurational you have Passed!!"
        result.style.backgroundColor="green"
    }else{
        result.innerHTML="Sorry you are Fail"
        result.style.backgroundColor="red"
    }
 }
 Next.addEventListener(("click"),function(){
 if(index<Quizz.length-1){index++;
        showquestion();
    }else{
        showres();
    }
    
 });
 

 showquestion();



 
