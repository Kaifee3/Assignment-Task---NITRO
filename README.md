File Upload System (MERN + Multer)
A simple file upload system built with React (Vite) for frontend, Node.js + Express + Multer for backend, and MongoDB for storage.

Setup Instructions
1. Clone Repository
   git clone https://github.com/your-username/file-upload-system.git
   cd file-upload-system

2. Backend Setup
   cd backend
   npm install

   Create a .env file inside backend/:
   PORT=8080
    MONGO_URI=mongodb://localhost:27017/file_backend
    REDIS_URL=redis://localhost:6379

    ## Run backend:
    npm start

####   Server will run on http://localhost:8080


3. Frontend Setup
cd frontend
npm install

Create a .env file inside frontend/:
VITE_API_URL=http://localhost:8080

npm run dev

### Frontend will run on http://localhost:5173


 API Documentation
 
1. Upload File
Endpoint:

POST /upload
Headers:

Content-Type: multipart/form-data
Body (form-data):

file: (binary) File to upload

Response (200):

{
  "message": "File uploaded & saved in DB",
  "file": {
    "_id": "66c8f8...",
    "originalName": "example.pdf",
    "filename": "c74d8f...",
    "path": "uploads/c74d8f...",
    "size": 204800,
    "createdAt": "2025-08-20T12:34:56.789Z"
  }
}
2. Fetch Files
Endpoint:

GET /files
Response (200):

[
  {
    "_id": "66c8f8...",
    "originalName": "example.pdf",
    "filename": "c74d8f...",
    "path": "uploads/c74d8f...",
    "size": 204800,
    "createdAt": "2025-08-20T12:34:56.789Z"
  }
]
3. Health Check
Endpoint:

GET /
Response (200):

Backend is running 
Sample Requests (cURL)
Upload File
curl -X POST http://localhost:8080/upload \
  -H "Content-Type: multipart/form-data" \
  -F "file=@/path/to/test.pdf"
Fetch Files
curl http://localhost:8080/files



## For Cheing in backend 
step1: mongosh
step2: show dbs
step3: use file_backend
step4: show collections
step5:db.files.find()

With this setup, your evaluator can clone, run, and test your project directly.