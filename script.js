// OPPORTUNITY LIST (like marketplace)
function addOpportunity() {
    let job = document.getElementById("jobTitle").value;
    let company = document.getElementById("company").value;

    let li = document.createElement("li");
    li.innerText = job + " - " + company;

    document.getElementById("opportunityList").appendChild(li);
}

// SKILL HUB
function showSkill(type) {
    let data = {
        coding: "Learn HTML, CSS, JavaScript → Build websites & get freelancing jobs",
        business: "Learn marketing, sales, entrepreneurship basics",
        communication: "Improve interview skills, public speaking, confidence"
    };

    document.getElementById("skillBox").innerText = data[type];
}