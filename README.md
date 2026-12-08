
# Resume Builder – ResumeCraft

A professional and responsive Resume Builder web application developed using HTML, CSS, and JavaScript.

The application allows users to enter their personal and professional details on the left side and instantly see their resume on the right side using a live preview feature.

Users can also download their completed resumes in PDF and DOCX formats.

---

## Project Overview

Resume Builder is a web-based application designed to simplify the resume creation process.

Instead of manually formatting a resume, users can enter their details into a form, and JavaScript automatically updates the corresponding sections of the resume.

### Key Features

- Professional and responsive user interface.
- Two-panel layout with form and live resume preview.
- Real-time resume updates while typing.
- Personal information management.
- Professional summary section.
- Dynamic education section.
- Dynamic work experience section.
- Dynamic project section.
- Technical skills section.
- Certifications section.
- Add and remove functionality for dynamic sections.
- Download resume in PDF format.
- Download editable resume in DOCX format.
- Reset functionality to clear all entered information.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive design |
| JavaScript | Application functionality |
| DOM Manipulation | Updating resume content |
| Event Handling | Handling user interactions |
| html2pdf.js | PDF generation |
| docx.js | DOCX generation |

---

## Project Structure

ResumeBuilder/

    index.html
    style.css
    script.js
    README.md

### File Description

**1. index.html**
- Creates the application structure.
- Contains the input form.
- Displays the live resume preview.
- Includes download and reset buttons.

**2. style.css**
- Provides professional styling.
- Creates the two-column layout.
- Styles the input fields and resume template.
- Implements responsive design.

**3. script.js**
- Handles user input events.
- Updates the resume preview dynamically.
- Adds and removes education, experience and project entries.
- Handles PDF and DOCX downloads.
- Implements reset functionality.

---

## Application Modules

### 1. Personal Information
Users can enter:
- Full Name
- Professional Title
- Email Address
- Phone Number
- Location
- LinkedIn Profile
- GitHub / Portfolio

### 2. Professional Summary
Users can write a short introduction describing their professional background, skills and career objectives.

### 3. Education
Users can add multiple education records, including:
- Degree
- College Name
- Graduation Year
- CGPA / Percentage

### 4. Work Experience
Users can add multiple work experience records, including:
- Job Title
- Company Name
- Duration
- Responsibilities

### 5. Projects
Users can showcase their projects with:
- Project Name
- Technologies Used
- Project Description

### 6. Technical Skills
Users can enter multiple technical skills separated by commas.

Example:
Python, SQL, Excel, JavaScript, HTML, CSS.

### 7. Certifications
Users can add multiple certifications, with each certification entered on a new line.

### 8. Resume Export
Users can download their resume in:
- PDF format
- DOCX format

---

## JavaScript Concepts Implemented

This project demonstrates practical implementation of JavaScript concepts.

| Concept | Implementation |
|---|---|
| DOM Selection | getElementById() |
| Event Handling | addEventListener() |
| Input Event | Live resume preview |
| Click Event | Add, remove and download |
| Functions | Reusable application logic |
| Arrays | Skills and certifications |
| forEach() | Iterating through entries |
| map() | Processing input values |
| filter() | Removing empty values |
| Arrow Functions | Event callbacks |
| Template Literals | Dynamic HTML creation |
| DOM Manipulation | createElement(), appendChild() |
| Event Delegation | Handling dynamic elements |
| Async/Await | File generation |
| Promises | Waiting for export operations |

---

## How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all three files are in the same folder.
4. Open `index.html`.
5. Right-click and select **Open with Live Server**.
6. Enter your information in the form.
7. View the automatically updated resume.
8. Download your resume in PDF or DOCX format.

**Note:** An internet connection is required to load the PDF and DOCX export libraries from their CDN links.

---

## Future Enhancements

- Multiple professional resume templates.
- Profile photo upload.
- Resume color customization.
- Save resume data using Local Storage.
- Edit and manage saved resumes.
- Resume template selection.
- Print resume functionality.
- Resume quality and completeness suggestions.

---

## Learning Outcomes

Through this project, I practiced:

- JavaScript DOM manipulation.
- JavaScript event handling.
- Dynamic HTML element creation.
- Event delegation.
- Array methods and functions.
- Handling user-generated form data.
- Working with external JavaScript libraries.
- Generating downloadable documents.

---

## Author

**Jidnyasha Khapne**

Computer Science Engineering Student

Skills: HTML, CSS, JavaScript, Python, SQL

---

## License

This project is created for educational and portfolio purposes.
