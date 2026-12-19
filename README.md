RabTech – Dashboard & API-Based Product Application

Project Overview

RabTech is a responsive web application developed using HTML, CSS, and JavaScript.

This project was initially developed as a dashboard application in Task 4 and enhanced in Task 5 with dynamic API integration, product filtering, sorting, search functionality, and client-side state management.

Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- REST API
- Fetch API
- Async/Await
- Local Storage
- GitHub

Task 4 – Dashboard Application

The Task 4 application includes a responsive dashboard interface with:

- Dashboard
- Users
- Reports
- Settings
- Reusable header, sidebar, and footer components
- Responsive layout

The original Task 4 dashboard files and screenshots are preserved in this project.

Task 5 – Dynamic API Integration

Task 5 enhances the application with dynamic JavaScript functionality using the FakeStoreAPI.

Features Implemented

1. REST API Integration
   
   - Fetches product data from FakeStoreAPI.
   - Uses JavaScript ES6+ async/await and fetch().

2. Real-Time Search
   
   - Dynamically searches products.
   - Updates displayed results without reloading the page.

3. Category Filtering
   
   - Displays category-based product filters.
   - Updates products based on the selected category.

4. Sorting
   
   - Sorts products based on price and available sorting options.

5. Local Storage
   
   - Stores cart items in localStorage.
   - Saves user preferences.
   - Maintains client-side state after refreshing the page.

6. Error Handling
   
   - Displays user-friendly error messages.
   - Provides a retry option when API requests fail.

7. Loading Skeleton
   
   - Displays loading placeholders while product data is being fetched.

8. Shopping Cart
   
   - Separate cart page.
   - Add and remove products.
   - Displays product quantity and total price.

Modular JavaScript Structure

The application uses separate JavaScript files for better code organization.

- api.js – Handles API requests and product data fetching.
- app.js – Handles product rendering, search, filtering, sorting, and cart functionality.
- cart.js – Manages cart display, quantity, removal, and total calculation.
- script.js – Handles the existing dashboard functionality.

API Used

FakeStoreAPI

https://fakestoreapi.com/products

This public REST API provides product information for testing and development.

Project Structure

RabTech_Task5/
│
├── index.html
├── users.html
├── reports.html
├── settings.html
├── products.html
├── cart.html
│
├── app.js
├── api.js
├── cart.js
├── script.js
├── component-loader.js
├── style.css
│
├── components/
│   ├── header.html
│   ├── sidebar.html
│   └── footer.html
│
├── Responsive demo screenshots/
│
└── README.md

How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension if it is not already installed.
4. Open "index.html" using Live Server.
5. Open "products.html" to access the API-based product application.
6. Ensure an internet connection is available to fetch live product data from the API.

Expected Outcome

The project demonstrates a responsive dashboard and a dynamic API-powered product application using modular JavaScript, asynchronous API calls, DOM manipulation, and localStorage.