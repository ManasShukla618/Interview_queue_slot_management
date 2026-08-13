// ================================
// GET HTML ELEMENTS
// ================================

const candidateForm = document.getElementById("candidateForm");
const queueList = document.getElementById("queueList");
const currentCandidate = document.getElementById("currentCandidate");
const callNextBtn = document.getElementById("callNextBtn");


// ================================
// QUEUE DATA
// ================================

let candidates = [];

let currentInterview = null;


// ================================
// JOIN QUEUE
// ================================

candidateForm.addEventListener("submit", function (event) {

    // Page refresh hone se rokna
    event.preventDefault();

    // Form se values lena
    const name = document.getElementById("name").value.trim();
    const rollNumber = document.getElementById("rollNumber").value.trim();
    const role = document.getElementById("role").value;


    // ================================
    // DUPLICATE CHECK
    // ================================

    const duplicate = candidates.some(function (candidate) {
        return candidate.rollNumber === rollNumber;
    });

    if (duplicate) {
        alert("This candidate is already in the queue!");
        return;
    }


    // Current interview wale candidate ko bhi check karo
    if (
        currentInterview !== null &&
        currentInterview.rollNumber === rollNumber
    ) {
        alert("This candidate is already in an interview!");
        return;
    }


    // ================================
    // CREATE CANDIDATE OBJECT
    // ================================

    const candidate = {
        id: Date.now(),
        name: name,
        rollNumber: rollNumber,
        role: role,
        status: "Waiting"
    };


    // Candidate ko queue mein add karo
    candidates.push(candidate);


    // Queue display update karo
    displayQueue();


    // Form clear karo
    candidateForm.reset();

    alert("Candidate added to the queue!");
});


// ================================
// DISPLAY QUEUE
// ================================

function displayQueue() {

    // Agar queue empty hai
    if (candidates.length === 0) {

        queueList.innerHTML = `
            <p>No candidates in the queue.</p>
        `;

        return;
    }


    // Purani list clear karo
    queueList.innerHTML = "";


    // Har candidate ke liye card banao
    candidates.forEach(function (candidate, index) {

        const candidateCard = document.createElement("div");

        candidateCard.className = "candidate-card";


        candidateCard.innerHTML = `

            <div class="candidate-info">

                <h3>
                    ${index + 1}. ${candidate.name}
                </h3>

                <p>
                    Roll No: ${candidate.rollNumber}
                </p>

                <p>
                    Role: ${candidate.role}
                </p>

            </div>

            <div>

                <span class="status waiting">
                    ${candidate.status}
                </span>

            </div>
        `;


        queueList.appendChild(candidateCard);

    });
}


// ================================
// CALL NEXT CANDIDATE
// ================================

callNextBtn.addEventListener("click", function () {


    // ================================
    // CHECK IF INTERVIEW IS ALREADY RUNNING
    // ================================

    if (currentInterview !== null) {

        alert(
            "Please complete the current interview before calling the next candidate."
        );

        return;
    }


    // ================================
    // CHECK EMPTY QUEUE
    // ================================

    if (candidates.length === 0) {

        alert("No candidates are waiting!");

        return;
    }


    // ================================
    // REMOVE FIRST CANDIDATE
    // ================================

    const nextCandidate = candidates.shift();


    // Status change
    nextCandidate.status = "In Interview";


    // Current interview mein store karo
    currentInterview = nextCandidate;


    // Current candidate display karo
    displayCurrentCandidate();


    // Queue update karo
    displayQueue();

});


// ================================
// DISPLAY CURRENT CANDIDATE
// ================================

function displayCurrentCandidate() {

    if (currentInterview === null) {

        currentCandidate.innerHTML = `
            <p>No candidate is currently being interviewed.</p>
        `;

        return;
    }


    currentCandidate.innerHTML = `

        <h3>${currentInterview.name}</h3>

        <p>
            Roll No: ${currentInterview.rollNumber}
        </p>

        <p>
            Applied Role: ${currentInterview.role}
        </p>

        <p>
            Status:
            <strong>${currentInterview.status}</strong>
        </p>

        <br>

        <button onclick="completeInterview()">
            Complete Interview
        </button>

    `;
}


// ================================
// COMPLETE INTERVIEW
// ================================

function completeInterview() {

    if (currentInterview === null) {
        return;
    }


    // Status change
    currentInterview.status = "Completed";


    // Interview complete
    currentInterview = null;


    // Screen update
    displayCurrentCandidate();

    displayQueue();


    alert("Interview completed!");
}