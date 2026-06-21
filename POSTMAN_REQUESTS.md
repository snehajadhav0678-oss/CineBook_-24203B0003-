# CineBook - Postman API Documentation

## Base URL
```
http://localhost:5000
```

---

## 1. Authentication APIs

### 1.1 Register User
**POST** `/auth/register`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "67a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

### 1.2 Login User
**POST** `/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "67a1b2c3d4e5f6g7h8i9j0k1",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

---

## 2. Movie APIs

### 2.1 Create Movie
**POST** `/movies`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "The Shawshank Redemption",
  "description": "A story of hope and friendship between two men imprisoned in a brutal prison.",
  "genre": "Drama",
  "duration": 142,
  "releaseDate": "1994-09-23",
  "language": "English",
  "rating": 9.3,
  "posterUrl": "https://example.com/poster.jpg"
}
```

**Response (201 Created):**
```json
{
  "message": "Movie created successfully",
  "movie": {
    "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
    "title": "The Shawshank Redemption",
    "description": "A story of hope and friendship between two men imprisoned in a brutal prison.",
    "genre": "Drama",
    "duration": 142,
    "releaseDate": "1994-09-23T00:00:00.000Z",
    "language": "English",
    "rating": 9.3,
    "posterUrl": "https://example.com/poster.jpg",
    "createdAt": "2025-02-01T10:30:00.000Z",
    "updatedAt": "2025-02-01T10:30:00.000Z"
  }
}
```

---

### 2.2 Get All Movies
**GET** `/movies`

**Response (200 OK):**
```json
{
  "message": "Movies fetched successfully",
  "movies": [
    {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
      "title": "The Shawshank Redemption",
      "description": "A story of hope and friendship between two men imprisoned in a brutal prison.",
      "genre": "Drama",
      "duration": 142,
      "releaseDate": "1994-09-23T00:00:00.000Z",
      "language": "English",
      "rating": 9.3,
      "posterUrl": "https://example.com/poster.jpg",
      "createdAt": "2025-02-01T10:30:00.000Z",
      "updatedAt": "2025-02-01T10:30:00.000Z"
    }
  ]
}
```

---

### 2.3 Get Movie by ID
**GET** `/movies/:id`

**Example:** `GET /movies/67a1b2c3d4e5f6g7h8i9j0k1`

**Response (200 OK):**
```json
{
  "message": "Movie fetched successfully",
  "movie": {
    "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
    "title": "The Shawshank Redemption",
    "description": "A story of hope and friendship between two men imprisoned in a brutal prison.",
    "genre": "Drama",
    "duration": 142,
    "releaseDate": "1994-09-23T00:00:00.000Z",
    "language": "English",
    "rating": 9.3,
    "posterUrl": "https://example.com/poster.jpg",
    "createdAt": "2025-02-01T10:30:00.000Z",
    "updatedAt": "2025-02-01T10:30:00.000Z"
  }
}
```

---

## 3. Show APIs

### 3.1 Create Show
**POST** `/shows`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "movieId": "67a1b2c3d4e5f6g7h8i9j0k1",
  "showTime": "2025-02-15T18:30:00",
  "theater": "PVR Cineplex - Screen 1",
  "seats": 100,
  "price": 250
}
```

**Response (201 Created):**
```json
{
  "message": "Show created successfully",
  "show": {
    "_id": "67a1b2c3d4e5f6g7h8i9j0k2",
    "movieId": {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
      "title": "The Shawshank Redemption",
      "description": "A story of hope and friendship between two men imprisoned in a brutal prison.",
      "genre": "Drama",
      "duration": 142,
      "releaseDate": "1994-09-23T00:00:00.000Z",
      "language": "English",
      "rating": 9.3,
      "posterUrl": "https://example.com/poster.jpg"
    },
    "showTime": "2025-02-15T18:30:00.000Z",
    "theater": "PVR Cineplex - Screen 1",
    "seats": 100,
    "availableSeats": 100,
    "price": 250,
    "createdAt": "2025-02-01T10:30:00.000Z",
    "updatedAt": "2025-02-01T10:30:00.000Z"
  }
}
```

---

### 3.2 Get All Shows
**GET** `/shows`

**Response (200 OK):**
```json
{
  "message": "Shows fetched successfully",
  "shows": [
    {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k2",
      "movieId": {
        "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
        "title": "The Shawshank Redemption"
      },
      "showTime": "2025-02-15T18:30:00.000Z",
      "theater": "PVR Cineplex - Screen 1",
      "seats": 100,
      "availableSeats": 95,
      "price": 250,
      "createdAt": "2025-02-01T10:30:00.000Z",
      "updatedAt": "2025-02-01T10:30:00.000Z"
    }
  ]
}
```

---

## 4. Booking APIs

### 4.1 Create Booking
**POST** `/bookings`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Request Body:**
```json
{
  "showId": "67a1b2c3d4e5f6g7h8i9j0k2",
  "seatsBooked": 5
}
```

**Response (201 Created):**
```json
{
  "message": "Booking created successfully",
  "booking": {
    "_id": "67a1b2c3d4e5f6g7h8i9j0k3",
    "userId": {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "showId": {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k2",
      "movieId": "67a1b2c3d4e5f6g7h8i9j0k1",
      "showTime": "2025-02-15T18:30:00.000Z",
      "theater": "PVR Cineplex - Screen 1",
      "price": 250
    },
    "seatsBooked": 5,
    "totalPrice": 1250,
    "bookingDate": "2025-02-01T10:35:00.000Z",
    "status": "confirmed",
    "createdAt": "2025-02-01T10:35:00.000Z",
    "updatedAt": "2025-02-01T10:35:00.000Z"
  }
}
```

---

### 4.2 Get All Bookings (User's Bookings)
**GET** `/bookings`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Response (200 OK):**
```json
{
  "message": "Bookings fetched successfully",
  "bookings": [
    {
      "_id": "67a1b2c3d4e5f6g7h8i9j0k3",
      "userId": {
        "_id": "67a1b2c3d4e5f6g7h8i9j0k1",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "showId": {
        "_id": "67a1b2c3d4e5f6g7h8i9j0k2",
        "theater": "PVR Cineplex - Screen 1",
        "showTime": "2025-02-15T18:30:00.000Z"
      },
      "seatsBooked": 5,
      "totalPrice": 1250,
      "bookingDate": "2025-02-01T10:35:00.000Z",
      "status": "confirmed",
      "createdAt": "2025-02-01T10:35:00.000Z",
      "updatedAt": "2025-02-01T10:35:00.000Z"
    }
  ]
}
```

---

### 4.3 Delete Booking (Cancel Booking)
**DELETE** `/bookings/:id`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: application/json
```

**Example:** `DELETE /bookings/67a1b2c3d4e5f6g7h8i9j0k3`

**Response (200 OK):**
```json
{
  "message": "Booking cancelled successfully"
}
```

---

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up MongoDB
- Make sure MongoDB is running on `mongodb://localhost:27017/cinebook`
- Or update the `MONGODB_URI` in `.env`

### 3. Configure .env File
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/cinebook
JWT_SECRET=your_secret_key_here_change_in_production
NODE_ENV=development
```

### 4. Start the Server
```bash
npm start
```

---

## Error Responses

### Validation Error (400)
```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### Authentication Error (401)
```json
{
  "message": "Invalid or expired token"
}
```

### Not Found Error (404)
```json
{
  "message": "Movie not found"
}
```

### Server Error (500)
```json
{
  "message": "Server error",
  "error": "Error details here"
}
```

---

## Testing Flow

1. **Register a new user** - POST `/auth/register`
2. **Login** - POST `/auth/login` (get token)
3. **Create a movie** - POST `/movies` (use token in Authorization header)
4. **Get all movies** - GET `/movies`
5. **Create a show** - POST `/shows` (use token in Authorization header)
6. **Get all shows** - GET `/shows`
7. **Create a booking** - POST `/bookings` (use token in Authorization header)
8. **Get your bookings** - GET `/bookings` (use token in Authorization header)
9. **Cancel a booking** - DELETE `/bookings/:id` (use token in Authorization header)

---

## Notes
- All protected routes require the `Authorization: Bearer <token>` header
- Tokens expire after 7 days
- Available seats are automatically updated when bookings are created or cancelled
- Users can only view and cancel their own bookings
