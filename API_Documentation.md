# Online Bookstore Management API

## 1. Project Overview
The Online Bookstore Management API is a RESTful backend application developed using Node.js, Express.js, and MongoDB. It allows users to manage books through CRUD operations.

## 2. Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JavaScript
- Vercel (Deployment)

## 3. Book Schema
- title: String (Required)
- author: String (Required)
- genre: String
- price: Number (Required, minimum 0)
- publishedDate: Date
- inStock: Boolean (Default: true)

## 4. Features
- Add new books
- Retrieve all books
- Retrieve a book by ID
- Update book details
- Delete a book 
- Search books by author and genre 
- Pagination support
- Input validation and error handling 

## 5. API Endpoints

| Method |    Endpoint      |   Description      | Status |


| GET     | /api/books        | Retrieve all books    | 200 |
| GET     | /api/books/:id    | Retrieve a book by ID | 200 |
| POST    | /api/books        | Add a new book        | 201 |
| PUT     | /api/books/:id    | Update a book         | 200 |
| DELETE  | /api/books/:id    | Delete a book         | 200 |

## 6. Search and Pagination

Books can be searched by author and genre.

Example:
`GET /api/books?author=Paulo&genre=Fiction`

Pagination is supported through page and limit parameters.

Example:
`GET /api/books?page=1&limit=5`

## 7. Error Handling
- 400 Bad Request: Invalid book ID or missing required fields.
- 404 Not Found: Book or API route does not exist.
- 500 Internal Server Error: Unexpected server errors.

## 8. Middleware
A custom middleware logs the HTTP method, requested endpoint, and timestamp for each request.

## 9. Running the Project

1. Install dependencies using `npm install`.
2. Create a .env file and configure MONGO_URI.
3. Start MongoDB.
4. Run the server using `npm run dev`.

## 10. Security

Environment variables are stored in .env, which is excluded from Git using .gitignore.

## 11. Testing Results

The API was tested using PowerShell and the deployed Vercel application.

| Feature | HTTP Method | Result |
|---|---|---|
| Add new books | POST | Passed |
| Retrieve all books | GET | Passed |
| Retrieve book by ID | GET | Passed |
| Update book details | PUT | Passed |
| Delete books | DELETE | Passed |
| Search by author | GET | Passed |
| Search by genre | GET | Passed |
| Pagination | GET | Passed |
| Input validation | POST | Passed |
| Invalid ID error handling | GET | Passed |

## Testing Environment: PowerShell, Vercel, MongoDB Atlas.
## Deployment Status: Successfully deployed

  
