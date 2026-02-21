A. Project Overview
- This project is a Personal Portfolio Website created as a requirement for the course. The purpose of this website is to present my professional profile as an Information Technology student. It shows my skills in web development, API integration, and handling user interactions through transaction features. The website includes different sections such as Home, About Me, Skills, Projects, and Contact, which together create a complete and functional portfolio.

B. Technologies Used
- This project was developed using HTML for the structure of the website, CSS for the design and layout, and JavaScript for interactivity, API integration, and form validation. These technologies work together to create a responsive and user-friendly web application.

C. API Integrations
- This portfolio includes three working API integrations: 
1. The first API used is the Leaflet Map API. It displays an interactive map that shows my exact location with a marker. The map loads dynamically from OpenStreetMap, and when the marker is clicked, my address is shown.
2. The second API used is Formspree. This API handles the submission of contact forms, project inquiries, and feedback forms. When a user submits a form, the data is sent to the Formspree server using JavaScript fetch. After submission, the user receives a success or error message depending on the result.
3. The third API used is the GitHub API. This API dynamically loads my GitHub repositories and displays them in the Projects section. When the user clicks the load button, the website fetches real-time data from my GitHub account and automatically creates project cards with the repository name, description, and link

D. Transaction Features
- This project includes two transaction-based features:
1. The first transaction feature is the Project Inquiry form. This allows users to submit a request for a project. The form includes JavaScript validation to make sure required fields are completed. Once submitted, the data is sent to Formspree, and the user sees a success or error message.
2. The second transaction feature is the Feedback Submission form. This allows users to submit testimonials or feedback. The form is validated using JavaScript to ensure that all required fields are filled in. The feedback data, including name, message, rating, and date, is stored in localStorage to simulate a database. The submitted feedback is displayed immediately on the website, and the user receives a confirmation message.
   
E. How to Run the Project
- To run the project, download the folder named Portfolio_Integ. After downloading, open the folder and double-click the home.html file. The website will automatically open in your web browser.

