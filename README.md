# CS-465 Full Stack Development

## Travlr Getaways

**Author:** Reynaldo Williams

**Institution:** Southern New Hampshire University

## Architecture

Throughout this course, I worked with different types of frontend development. The customer-facing side of Travlr Getaways uses Express, HTML, JavaScript, and Handlebars templates. Express handles requests, while Handlebars allows trip information to be displayed dynamically instead of manually updating each HTML page.

The administrative side uses Angular to create a single-page application (SPA). Unlike the customer-facing website, Angular allows administrators to view, add, and edit trips without reloading the entire webpage. This makes the administrative side more interactive and easier to use.

MongoDB was used for the backend because it stores information in documents rather than traditional relational database tables. This worked well for storing trip information such as names, descriptions, prices, and resort details. Mongoose helped define the structure of the data and manage communication between the application and the database.

## Functionality

JavaScript is a programming language used to perform tasks and control application behavior, while JSON is a format used to store and exchange data. In the Travlr application, JSON allows the frontend and backend to exchange trip information through the REST API.

One example of refactoring was replacing static HTML trip information with dynamic Handlebars templates. Another example was separating the Angular trip display into a reusable Trip Card component. I also used a shared trip data service to handle communication with the API.

Reusable components reduce repeated code, make the application easier to maintain, and help keep the appearance consistent. Instead of creating a separate layout for every trip, the same component can display different trip information.

## Testing

Throughout the development process, I used Postman and my web browser to test the application. I used GET requests to retrieve trip information, POST requests to add new records, and PUT requests to update existing trips.

An endpoint is a specific address through which the frontend communicates with the backend. For example, /api/trips allows the application to retrieve trip information, while /api/trips/:tripCode allows it to access a specific trip.

Testing became more challenging after security was added in Module Seven. I implemented authentication using Passport and JSON Web Tokens (JWT). When I tested a protected PUT request without a valid token, the server returned a 401 Unauthorized response. After logging in and providing a valid token, I was able to update the trip successfully.

This helped me understand that testing is not only about making sure an application works but also making sure that unauthorized users cannot perform restricted actions.

## Reflection

This course helped me bring together many of the skills I developed throughout my computer science degree. Before completing this project, I had worked with different programming languages, databases, and software development concepts in separate courses. Full stack development helped me better understand how these different areas work together to create a functional application.

There were times when I encountered routing errors, database connection issues, and Angular compilation problems. Working through these challenges helped me improve my troubleshooting skills and become more comfortable identifying where a problem was coming from.

I developed practical skills in frontend and backend development, MongoDB, REST APIs, authentication, Git, GitHub, and application testing. These skills will help me become a more marketable candidate because I now have experience working with multiple parts of a web application rather than focusing on only one area.

As I complete my bachelor's degree in computer science, I plan to continue my education at the postgraduate level. I am particularly interested in artificial intelligence, machine learning, and cybersecurity. I also look forward to using what I have learned to develop applications that solve real-world problems and potentially create business opportunities.

Overall, I am happy with how this project turned out. It has given me a better understanding of full stack development and a foundation that I can continue building on throughout my career.

## Reference

Southern New Hampshire University. (2024). CS 465 Full Stack Development: Full Stack Guide. Revised December 31, 2024.
