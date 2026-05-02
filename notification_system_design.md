# Campus Notification App (Frontend)

This project is a React-based frontend application that displays campus notifications such as events, results, and placement updates. The main goal was to build a clean and functional UI while integrating the provided APIs and following the given guidelines.

## Features

* View all notifications fetched from the API
* Filter notifications by type (Event, Result, Placement)
* Separate page for top priority notifications
* Pagination support for browsing data
* Responsive layout for both desktop and mobile
* Logging implemented for API calls and user actions

## Tech Stack

* React (JavaScript)
* Axios (for API integration)
* Material UI / CSS (for styling)

## Project Structure

```
AP23110010509/
├── logging_middleware/
│   └── logger.js

├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
├── notification_system_design.md
└── .gitignore
```

## How the App Works

* The application generates an authentication token using the provided credentials.
* This token is used to make API calls for fetching notifications.
* Notifications are displayed on the home page with filtering options.
* A separate page shows top notifications based on priority:

  * Placement > Result > Event
  * Latest notifications first
* Logging is handled through a reusable function instead of using console logs.

## Logging

Logging is implemented as required using a custom function:

```
Log(stack, level, package, message)
```

Logs are triggered during:

* API requests
* Page loads
* Filter changes
* Error handling

## Setup Instructions

1. Clone the repository
2. Navigate to the frontend folder:

   ```
   cd notification_app_fe
   ```
3. Install dependencies:

   ```
   npm install
   ```
4. Start the development server:

   ```
   npm start
   ```

The app will run on:

```
http://localhost:3000
```

## Notes

* The application does not store any data locally; all data is fetched from the API.
* No authentication UI is required as per the instructions.
* Logging is implemented without using console logs.

---

This project focuses on API integration, clean UI design, and maintaining a proper project structure while following the given guidelines.

## Screenshots

### Home Page
![Home](C:\Users\anjali desai\OneDrive\Documents\Semester 6\notification-app\images\Screenshot 2026-05-02 125040.png)

### Filter Functionality
![Filter](C:\Users\anjali desai\OneDrive\Documents\Semester 6\notification-app\images\Screenshot 2026-05-02 125142.png)

### Priority Page
![Priority](C:\Users\anjali desai\OneDrive\Documents\Semester 6\notification-app\images\Screenshot 2026-05-02 125201.png)