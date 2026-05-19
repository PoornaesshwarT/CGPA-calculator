const subjectsContainer = document.getElementById("subjects-container");

const gradePoints = {
    "O":10,
    "A+":9,
    "A":8,
    "B+":7,
    "B":6,
    "C":5
};

function createSubjectRow(){

    const div = document.createElement("div");
    div.classList.add("subject");

    div.innerHTML = `
    
    <select class="grade">
        <option value="">Select Grade</option>
        <option value="O">O</option>
        <option value="A+">A+</option>
        <option value="A">A</option>
        <option value="B+">B+</option>
        <option value="B">B</option>
        <option value="C">C</option>
    </select>

    <input type="number" class="credit" placeholder="Credit">
    
    `;

    subjectsContainer.appendChild(div);
}

for(let i=0;i<6;i++){
    createSubjectRow();
}

function addSubject(){
    createSubjectRow();
}

function calculateCGPA(){

    const grades = document.querySelectorAll(".grade");
    const credits = document.querySelectorAll(".credit");

    let totalPoints = 0;
    let totalCredits = 0;

    for(let i=0;i<grades.length;i++){

        let grade = grades[i].value;
        let credit = parseFloat(credits[i].value);

        if(grade && !isNaN(credit)){

            totalPoints += gradePoints[grade] * credit;
            totalCredits += credit;
        }
    }

    if(totalCredits > 0){

        let cgpa = totalPoints / totalCredits;

        document.getElementById("cgpa").innerHTML =
        cgpa.toFixed(2);

        document.getElementById("credits").innerHTML =
        "Credits: " + totalCredits;

        document.getElementById("points").innerHTML =
        "Points: " + totalPoints;

    }else{

        document.getElementById("cgpa").innerHTML = "0.00";

        document.getElementById("credits").innerHTML =
        "Credits: 0";

        document.getElementById("points").innerHTML =
        "Points: 0";
    }
}