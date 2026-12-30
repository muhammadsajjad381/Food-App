 Food-App REST API (Node.js, Express & MongoDB)

A modular, production-structured RESTful backend for a food delivery platform built with Node.js, Express.js, MongoDB (Mongoose), and JWT Authentication.
This project implements clean MVC architecture, relational data modeling (ObjectId references & .populate()), and resource-level ownership authorization to protect user-created restaurants, categories, and menu items.

Key Features

• Authentication & Security: User registration and login with password hashing and Bearer JWT verification middleware (authMiddleware).
• Owner-Level Authorization (RBAC/BOLA Protection): Every restaurant, category, and food item is bound to its authenticated creator (req.userId). Update (PUT) and Delete (DELETE) endpoints verify ownership before executing, returning 403 Forbidden to unauthorized users.
• Relational Data Modeling: Menu items (Foods) reference both Restaurant and Category schemas using MongoDB ObjectIds and dynamically populate details on read queries.
• Clean Response Projection & Validation: Validates MongoDB ObjectId formats, prevents ownership tampering on updates, and excludes internal metadata (__v) from public API responses.
• API Documentation & Proof of Testing: Includes tested request/response captures in the API_Screenshots/ directory.

🛠️ Tech Stack

• Runtime: Node.js
• Framework: Express.js
• Database & ODM: MongoDB Atlas & Mongoose
• Authentication: JSON Web Tokens (jsonwebtoken) & bcryptjs
• Middleware & Utilities: cors, morgan, dotenv

📂 Project Structure

Show Code
Download diagram SVG

 API Endpoints


Auth & User Routes


Method	Endpoint	Access	Description
POST
	/api/v1/auth/register	Public	Register a new user account
POST
	/api/v1/auth/login	Public	Authenticate user and receive JWT
GET
	/api/v1/user/getUser	Private (JWT)	Get logged-in user profile


Restaurant Routes


Method	Endpoint	Access	Description
POST
	/api/v1/restaurant/create	Private (JWT)	Create a new restaurant linked to req.userId
GET
	/api/v1/restaurant/getAll	Public	Fetch all restaurants
GET
	/api/v1/restaurant/get/:id	Public	Fetch a single restaurant by ID
PUT
	/api/v1/restaurant/update/:id	Owner Only (JWT)	Update restaurant details
DELETE
	/api/v1/restaurant/delete/:id	Owner Only (JWT)	Delete a restaurant


 Category Routes


Method	Endpoint	Access	Description
POST
	/api/v1/category/create	Private (JWT)	Create a unique food category
GET
	/api/v1/category/getAll	Public	Fetch all categories
PUT
	/api/v1/category/update/:id	Owner Only (JWT)	Update a category
DELETE
	/api/v1/category/delete/:id	Owner Only (JWT)	Delete a category


Food / Menu Item Routes


Method	Endpoint	Access	Description
POST
	/api/v1/food/create	Owner Only (JWT)	Add a food item to an owned restaurant
GET
	/api/v1/food/getAll	Public	Fetch all food items (populated with category & restaurant)
GET
	/api/v1/food/get/:id	Public	Fetch a single food item by ID
GET
	/api/v1/food/getByRestaurant/:id	Public	Fetch all menu items belonging to a specific restaurant
PUT
	/api/v1/food/update/:id	Owner Only (JWT)	Update a food item
DELETE
	/api/v1/food/delete/:id	Owner Only (JWT)	Delete a food item


Local Setup & Installation

1. Clone the repositorybash
git clone https://github.com
cd Food-App
Use code with caution.
2. Install dependenciesbash
npm install
Use code with caution.
3. Configure environment variables
Create a .env file in the root directory and add:env
PORT=8080
MONGO_URL=your_mongodb_atlas_connection_string
JWT_SECRET_KEY=your_super_secret_jwt_key
Use code with caution.
4. Run the development serverbash
npm run dev
Use code with caution.
The server will start on http://localhost:8080.

Author

Muhammad Sajjad
• Portfolio: msajjad-swart.vercel.app
• GitHub: @muhammadsajjad381
• LinkedIn: linkedin.com


Food-App/
├── API_Screenshots/           # Tested Thunder Client / Postman API responses
├── config/
│   └── db.js                  # MongoDB Atlas connection setup
├── controllers/
│   ├── authController.js      # Register & login handlers
│   ├── categoryController.js  # Category CRUD with creator verification
│   ├── foodController.js      # Food CRUD, restaurant menu lookup & population
│   ├── restaurantController.js# Restaurant CRUD with owner verification
│   └── userController.js      # User profile management
├── middlewares/
│   └── authMiddleware.js      # JWT Bearer token verification & userId injection
├── models/
│   ├── categoryModel.js       # Category schema
│   ├── foodModel.js           # Food schema (refs: Category, Restaurant, User)
│   ├── resturantModel.js      # Restaurant schema (ref: User)
│   └── userModel.js           # User schema
├── routes/
│   ├── authRoutes.js
│   ├── categoryRoutes.js
│   ├── foodRoutes.js
│   ├── restaurantRoutes.js
│   └── userRoutes.js
├── .gitignore
├── package.json
└── server.js  