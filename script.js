
// ======================================
// 1. SELECT HTML ELEMENTS
// ======================================

const nameInput = document.getElementById("name");
const titleInput = document.getElementById("title");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const locationInput = document.getElementById("location");
const linkedinInput = document.getElementById("linkedin");
const githubInput = document.getElementById("github");
const summaryInput = document.getElementById("summary");
const skillsInput = document.getElementById("skills");
const certificationsInput = document.getElementById("certifications");


// ======================================
// 2. LIVE PREVIEW EVENT HANDLING
// ======================================

const inputs = [
    nameInput,
    titleInput,
    emailInput,
    phoneInput,
    locationInput,
    linkedinInput,
    githubInput,
    summaryInput,
    skillsInput,
    certificationsInput
];

function updatePersonalDetails() {

    document.getElementById("previewName").textContent =
        nameInput.value || "YOUR NAME";

    document.getElementById("previewTitle").textContent =
        titleInput.value || "Professional Title";

    document.getElementById("previewEmail").textContent =
        emailInput.value || "Email address";

    document.getElementById("previewPhone").textContent =
        phoneInput.value || "Phone number";

    document.getElementById("previewLocation").textContent =
        locationInput.value || "Location";

    document.getElementById("previewLinkedin").textContent =
        linkedinInput.value;

    document.getElementById("previewGithub").textContent =
        githubInput.value;

    document.getElementById("previewSummary").textContent =
        summaryInput.value || "Your professional summary will appear here.";

    updateSkills();
    updateCertifications();
}


// Add input event listener to all personal detail inputs

inputs.forEach(input => {

    input.addEventListener("input", updatePersonalDetails);

});


// ======================================
// 3. DYNAMIC EDUCATION SECTION
// ======================================

const educationFields =
    document.getElementById("educationFields");

const previewEducation =
    document.getElementById("previewEducation");

function addEducation() {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Education Details</h4>

        <div class="input-group">
            <label>Degree</label>
            <input type="text" class="degree"
            placeholder="B.E. Computer Science">
        </div>

        <div class="input-group">
            <label>College Name</label>
            <input type="text" class="college"
            placeholder="Enter college name">
        </div>

        <div class="input-group">
            <label>Year</label>
            <input type="text" class="eduYear"
            placeholder="2022 - 2026">
        </div>

        <div class="input-group">
            <label>CGPA / Percentage</label>
            <input type="text" class="grade"
            placeholder="7.9 CGPA">
        </div>

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    educationFields.appendChild(card);
}


// ======================================
// 4. DYNAMIC EXPERIENCE SECTION
// ======================================

const experienceFields =
    document.getElementById("experienceFields");

const previewExperience =
    document.getElementById("previewExperience");

function addExperience() {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Experience Details</h4>

        <div class="input-group">
            <label>Job Title</label>
            <input type="text" class="job"
            placeholder="Data Analyst Intern">
        </div>

        <div class="input-group">
            <label>Company Name</label>
            <input type="text" class="company"
            placeholder="Company name">
        </div>

        <div class="input-group">
            <label>Duration</label>
            <input type="text" class="duration"
            placeholder="June 2025 - August 2025">
        </div>

        <div class="input-group">
            <label>Responsibilities</label>
            <textarea class="responsibilities"
            placeholder="Describe your responsibilities"></textarea>
        </div>

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    experienceFields.appendChild(card);
}


// ======================================
// 5. DYNAMIC PROJECT SECTION
// ======================================

const projectFields =
    document.getElementById("projectFields");

const previewProjects =
    document.getElementById("previewProjects");

function addProject() {

    const card = document.createElement("div");

    card.className = "entry-card";

    card.innerHTML = `
        <h4>Project Details</h4>

        <div class="input-group">
            <label>Project Name</label>
            <input type="text" class="projectName"
            placeholder="Netflix Data Analysis">
        </div>

        <div class="input-group">
            <label>Technologies Used</label>
            <input type="text" class="technology"
            placeholder="Python, SQL, Excel">
        </div>

        <div class="input-group">
            <label>Project Description</label>
            <textarea class="projectDescription"
            placeholder="Describe your project"></textarea>
        </div>

        <button type="button" class="remove-btn">
            Remove
        </button>
    `;

    projectFields.appendChild(card);
}


// ======================================
// 6. ADD BUTTON EVENT LISTENERS
// ======================================

document.getElementById("addEducation")
    .addEventListener("click", addEducation);

document.getElementById("addExperience")
    .addEventListener("click", addExperience);

document.getElementById("addProject")
    .addEventListener("click", addProject);


// ======================================
// 7. EVENT DELEGATION
// ======================================

// One event listener handles all dynamic cards.

const dynamicContainers = [
    educationFields,
    experienceFields,
    projectFields
];

dynamicContainers.forEach(container => {

    container.addEventListener("input", updateResume);

    container.addEventListener("click", function(event) {

        if (event.target.classList.contains("remove-btn")) {

            const card = event.target.closest(".entry-card");

            card.remove();

            updateResume();
        }

    });

});


// ======================================
// 8. UPDATE EDUCATION PREVIEW
// ======================================

function updateEducation() {

    previewEducation.replaceChildren();

    const cards = document.querySelectorAll(
        "#educationFields .entry-card"
    );

    if (cards.length === 0) {
        previewEducation.innerHTML =
            '<p class="empty">Add your education details.</p>';
        return;
    }

    cards.forEach(card => {

        const degree = card.querySelector(".degree").value;
        const college = card.querySelector(".college").value;
        const year = card.querySelector(".eduYear").value;
        const grade = card.querySelector(".grade").value;

        const item = document.createElement("div");

        item.className = "resume-item";

        const heading = document.createElement("h4");
        heading.textContent = degree || "Degree";

        const subtitle = document.createElement("p");
        subtitle.className = "sub";
        subtitle.textContent = [college, year]
            .filter(Boolean).join(" | ");

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = grade;

        item.append(heading, subtitle, description);

        previewEducation.appendChild(item);

    });

}


// ======================================
// 9. UPDATE EXPERIENCE PREVIEW
// ======================================

function updateExperience() {

    previewExperience.replaceChildren();

    const cards = document.querySelectorAll(
        "#experienceFields .entry-card"
    );

    if (cards.length === 0) {
        previewExperience.innerHTML =
            '<p class="empty">Add your work experience.</p>';
        return;
    }

    cards.forEach(card => {

        const job = card.querySelector(".job").value;
        const company = card.querySelector(".company").value;
        const duration = card.querySelector(".duration").value;
        const responsibilities =
            card.querySelector(".responsibilities").value;

        const item = document.createElement("div");

        item.className = "resume-item";

        const heading = document.createElement("h4");
        heading.textContent = job || "Job Title";

        const subtitle = document.createElement("p");
        subtitle.className = "sub";
        subtitle.textContent =
            [company, duration].filter(Boolean).join(" | ");

        const description = document.createElement("p");
        description.className = "description";
        description.textContent = responsibilities;

        item.append(heading, subtitle, description);

        previewExperience.appendChild(item);

    });

}


// ======================================
// 10. UPDATE PROJECT PREVIEW
// ======================================

function updateProjects() {

    previewProjects.replaceChildren();

    const cards = document.querySelectorAll(
        "#projectFields .entry-card"
    );

    if (cards.length === 0) {
        previewProjects.innerHTML =
            '<p class="empty">Add your projects.</p>';
        return;
    }

    cards.forEach(card => {

        const projectName =
            card.querySelector(".projectName").value;

        const technology =
            card.querySelector(".technology").value;

        const description =
            card.querySelector(".projectDescription").value;

        const item = document.createElement("div");

        item.className = "resume-item";

        const heading = document.createElement("h4");
        heading.textContent = projectName || "Project Name";

        const subtitle = document.createElement("p");
        subtitle.className = "sub";
        subtitle.textContent = technology;

        const desc = document.createElement("p");
        desc.className = "description";
        desc.textContent = description;

        item.append(heading, subtitle, desc);

        previewProjects.appendChild(item);

    });

}


// ======================================
// 11. UPDATE SKILLS
// ======================================

function updateSkills() {

    const skillBox =
        document.getElementById("previewSkills");

    skillBox.replaceChildren();

    const skills = skillsInput.value
        .split(",")
        .map(skill => skill.trim())
        .filter(skill => skill !== "");

    if (skills.length === 0) {

        skillBox.innerHTML =
            '<p class="empty">Add your skills.</p>';

        return;
    }

    skills.forEach(skill => {

        const span = document.createElement("span");

        span.className = "skill";

        span.textContent = skill;

        skillBox.appendChild(span);

    });

}


// ======================================
// 12. UPDATE CERTIFICATIONS
// ======================================

function updateCertifications() {

    const certBox =
        document.getElementById("previewCertifications");

    certBox.replaceChildren();

    const certifications = certificationsInput.value
        .split("\n")
        .map(cert => cert.trim())
        .filter(cert => cert !== "");

    if (certifications.length === 0) {

        const li = document.createElement("li");
        li.className = "empty";
        li.textContent = "Add your certifications.";

        certBox.appendChild(li);

        return;
    }

    certifications.forEach(cert => {

        const li = document.createElement("li");

        li.textContent = cert;

        certBox.appendChild(li);

    });

}


// ======================================
// 13. MAIN UPDATE FUNCTION
// ======================================

function updateResume() {

    updatePersonalDetails();

    updateEducation();

    updateExperience();

    updateProjects();

    updateSkills();

    updateCertifications();

}


// ======================================
// 14. RESET APPLICATION
// ======================================

document.getElementById("resetBtn")
    .addEventListener("click", function() {

        const confirmReset = confirm(
            "Are you sure you want to reset your resume?"
        );

        if (!confirmReset) return;

        document.querySelectorAll("input, textarea")
            .forEach(input => input.value = "");

        educationFields.replaceChildren();
        experienceFields.replaceChildren();
        projectFields.replaceChildren();

        updateResume();

    });


// ======================================
// 15. DOWNLOAD RESUME AS PDF
// ======================================

document.getElementById("pdfBtn")
    .addEventListener("click", async function() {

        const resume = document.getElementById("resume");

        const fileName =
            nameInput.value.trim().replace(/[^a-z0-9-_]/gi, "_")
            || "My";

        const options = {

            margin: 10,

            filename: `${fileName}_Resume.pdf`,

            image: {
                type: "jpeg",
                quality: 0.98
            },

            html2canvas: {
                scale: 2,
                useCORS: true,
                backgroundColor: "#ffffff"
            },

            jsPDF: {
                unit: "mm",
                format: "a4",
                orientation: "portrait"
            },

            pagebreak: {
                mode: ["css", "legacy"]
            }

        };

        try {

            await html2pdf()
                .set(options)
                .from(resume)
                .save();

        } catch (error) {

            console.error(error);

            alert("Unable to download PDF.");

        }

    });


// ======================================
// 16. DOWNLOAD RESUME AS DOCX
// ======================================

document.getElementById("docxBtn")
    .addEventListener("click", async function() {

        const {
            Document,
            Packer,
            Paragraph,
            TextRun,
            HeadingLevel
        } = window.docx;

        const children = [];

        function addHeading(text) {

            children.push(
                new Paragraph({
                    text: text,
                    heading: HeadingLevel.HEADING_2,
                    spacing: { before: 250, after: 100 }
                })
            );

        }

        function addText(text, options = {}) {

            if (!text) return;

            children.push(
                new Paragraph({
                    children: [
                        new TextRun({
                            text: text,
                            size: 20,
                            ...options
                        })
                    ],
                    spacing: { after: 80 }
                })
            );

        }

        function addEntry(title, subtitle, description) {

            addText(title, { bold: true, size: 22 });

            addText(subtitle, { color: "176B67" });

            addText(description);

        }

        // PERSONAL INFORMATION

        addText(nameInput.value || "YOUR NAME", {
            bold: true,
            size: 36,
            color: "173B3A"
        });

        addText(titleInput.value, {
            bold: true,
            color: "159B85"
        });

        addText([
            emailInput.value,
            phoneInput.value,
            locationInput.value
        ].filter(Boolean).join(" | "));

        addText([
            linkedinInput.value,
            githubInput.value
        ].filter(Boolean).join(" | "));

        // SUMMARY

        if (summaryInput.value.trim()) {

            addHeading("PROFESSIONAL SUMMARY");

            addText(summaryInput.value);

        }

        // EDUCATION

        const educationCards = document.querySelectorAll(
            "#educationFields .entry-card"
        );

        if (educationCards.length) {

            addHeading("EDUCATION");

            educationCards.forEach(card => {

                addEntry(
                    card.querySelector(".degree").value,
                    [
                        card.querySelector(".college").value,
                        card.querySelector(".eduYear").value
                    ].filter(Boolean).join(" | "),
                    card.querySelector(".grade").value
                );

            });

        }

        // EXPERIENCE

        const experienceCards = document.querySelectorAll(
            "#experienceFields .entry-card"
        );

        if (experienceCards.length) {

            addHeading("WORK EXPERIENCE");

            experienceCards.forEach(card => {

                addEntry(
                    card.querySelector(".job").value,
                    [
                        card.querySelector(".company").value,
                        card.querySelector(".duration").value
                    ].filter(Boolean).join(" | "),
                    card.querySelector(".responsibilities").value
                );

            });

        }

        // PROJECTS

        const projectCards = document.querySelectorAll(
            "#projectFields .entry-card"
        );

        if (projectCards.length) {

            addHeading("PROJECTS");

            projectCards.forEach(card => {

                addEntry(
                    card.querySelector(".projectName").value,
                    card.querySelector(".technology").value,
                    card.querySelector(".projectDescription").value
                );

            });

        }

        // SKILLS

        const skills = skillsInput.value
            .split(",")
            .map(skill => skill.trim())
            .filter(Boolean);

        if (skills.length) {

            addHeading("TECHNICAL SKILLS");

            addText(skills.join(" | "));

        }

        // CERTIFICATIONS

        const certifications = certificationsInput.value
            .split("\n")
            .map(cert => cert.trim())
            .filter(Boolean);

        if (certifications.length) {

            addHeading("CERTIFICATIONS");

            certifications.forEach(cert => {
                addText("• " + cert);
            });

        }

        try {

            const doc = new Document({

                sections: [
                    {
                        properties: {
                            page: {
                                size: {
                                    width: 11906,
                                    height: 16838
                                },
                                margin: {
                                    top: 850,
                                    bottom: 850,
                                    left: 950,
                                    right: 950
                                }
                            }
                        },

                        children: children

                    }
                ]

            });

            const blob = await Packer.toBlob(doc);

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            const fileName =
                nameInput.value.trim().replace(/[^a-z0-9-_]/gi, "_")
                || "My";

            link.href = url;

            link.download = `${fileName}_Resume.docx`;

            link.click();

            URL.revokeObjectURL(url);

        } catch (error) {

            console.error(error);

            alert("Unable to download DOCX.");

        }

    });


// ======================================
// 17. INITIALIZE APPLICATION
// ======================================

// Add one empty entry in each repeatable section.

addEducation();

addExperience();

addProject();

updateResume();
