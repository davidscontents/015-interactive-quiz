const questionWithAnswer = [["What is the capital of Canada?", "Ottawa"],
                            ["What is the capital of Italy?", "Rome"],
                            ["What is the capital of Egypt?", "Cairo"],
                            ["What is the capital of Brazil?", "Brasília"],
                            ["What is the capital of Australia?", "Canberra"],
                            ["What is the capital of South Korea?", "Seoul"],
                            ["What is the capital of France?", "Paris"],
                            ["What is the capital of Japan?", "Tokyo"],
                            ["What is the capital of Spain?", "Madrid"],
                            ["What is the capital of China?", "Beijing"]
                        ];

const optionList = [["Vancouver", "Toronto", "Ottawa", "Montreal"],
                    ["Milan", "Rome", "Florence", "Venice"], 
                    ["Alexandria", "Luxor", "Giza", "Cairo"], 
                    ["Rio de Janeiro", "São Paulo", "Brasília", "Salvador"], 
                    ["Canberra", "Sydney", "Melbourne", "Perth"], 
                    ["Busan", "Incheon", "Daegu", "Seoul"], 
                    ["Lyon", "Marseille", "Paris", "Nice"], 
                    ["Kyoto", "Osaka", "Tokyo", "Hiroshima"], 
                    ["Barcelona", "Madrid", "Valencia", "Seville"],
                    ["Beijing", "Shanghai", "Guangzhou", "Hong Kong"]
                ];

const optionClass = document.querySelectorAll(".option");
const submitBtn = document.querySelector("#interact button");
const currentQuestion = document.querySelector(".question h2");
const label = document.querySelectorAll(".option label");
const feedback = document.querySelector("#result");
var index = 0;
var labelValue = "";
var count = 1;

function getQuestion(question, options) {
    let valueChange = ""
    currentQuestion.innerHTML = (index+1) + ". " + question;
    
    let optionOrder = "";
    for (let i=0; i<options.length; i++) {
        switch (i) {
            case 0:
                optionOrder = "A. ";
                valueChange = options[i];
                break;
            case 1:
                optionOrder = "B. ";
                valueChange = options[i];
                break;
            case 2:
                optionOrder = "C. ";
                valueChange = options[i];
                break;
            case 3:
                optionOrder = "D. ";
                valueChange = options[i];
                break;
            default:
                console.log("Unexpected error occured!");

        }
        document.querySelectorAll(".option label")[i].innerHTML = optionOrder + options[i];
        label[i].setAttribute("value", valueChange);
    }
}

function checkAnswer(labelValue) {
    switch (labelValue) {
        case questionWithAnswer[0][1]:
            return true;

        case questionWithAnswer[1][1]:
            return true;

        case questionWithAnswer[2][1]:
            return true;

        case questionWithAnswer[3][1]:
            return true;

        case questionWithAnswer[4][1]:
            return true;

        case questionWithAnswer[5][1]:
            return true;

        case questionWithAnswer[6][1]:
            return true;

        case questionWithAnswer[7][1]:
            return true;

        case questionWithAnswer[8][1]:
            return true;

        case questionWithAnswer[9][1]:
            return true;

        default:
            console.log("Error!");
        }
}

for(let i=0; i<optionClass.length; i++) {
    optionClass[i].addEventListener("change", function() {
        labelValue = this.querySelector("label").getAttribute("value");
    });
}

submitBtn.addEventListener("click", function() {
    let result = checkAnswer(labelValue);

    if (result && index < questionWithAnswer.length-1) {
        index++;
        count++;
        getQuestion(questionWithAnswer[index][0], optionList[index]);
    } else if (!result) {
        count--;
        alert("Incorrect")
        feedback.innerHTML = "Answer: " + questionWithAnswer[index][1];
        
        setTimeout(function() {
            feedback.innerHTML = "";
        }, 2000);
    } else {
        // console.log(index, count);
        feedback.innerHTML = "Score: " + count + "/10";
    }
    
    
});

getQuestion(questionWithAnswer[index][0], optionList[index]);
