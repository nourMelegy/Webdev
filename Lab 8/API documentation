# Lab 8 – Node.js Backend REST API

## 1. Project Description

This project implements a REST API using **Node.js** and **Express.js**.

It allows users to create, view, edit, and delete posts, as well as add and view comments.

Data is stored temporarily using JavaScript arrays and objects (in-memory storage).

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript

## 3. Installation and Running

1. Install the project dependencies:

```bash
npm install
```

2. Start the server:

```bash
node server.js
```

3. The server runs at:

```text
http://localhost:3000
```

## 4. API Endpoints

### 1. Create a Post

- **Method:** POST
- **Endpoint:** `/posts`
- **Description:** Creates a new post.

**Request Body:**

```json
{
  "title": "Hello",
  "content": "My first post"
}
```

**Success Response:** `201 Created`

```json
{
  "id": 1,
  "title": "Hello",
  "content": "My first post",
  "comments": []
}
```

### 2. Read All Posts

- **Method:** GET
- **Endpoint:** `/posts`
- **Description:** Returns all posts.

**Success Response:** `200 OK`

```json
[
  {
    "id": 1,
    "title": "Hello",
    "content": "My first post",
    "comments": []
  }
]
```

### 3. Edit a Post

- **Method:** PUT
- **Endpoint:** `/posts/:id`
- **Description:** Updates the title or content of an existing post.

**Request Body:**

```json
{
  "title": "Updated Hello",
  "content": "Updated content"
}
```

**Success Response:** `200 OK`

Returns the updated post.

**Error Response:** `404 Not Found` if the post does not exist.

### 4. Delete a Post

- **Method:** DELETE
- **Endpoint:** `/posts/:id`
- **Description:** Deletes a post using its ID.

**Success Response:** `200 OK`

```json
{
  "message": "Post deleted"
}
```

**Error Response:** `404 Not Found` if the post does not exist.

### 5. Add a Comment

- **Method:** POST
- **Endpoint:** `/posts/:id/comments`
- **Description:** Adds a comment to a specific post.

**Request Body:**

```json
{
  "content": "Nice post!"
}
```

**Success Response:** `201 Created`

```json
{
  "content": "Nice post!"
}
```

**Error Response:** `404 Not Found` if the post does not exist.

### 6. Read Comments

- **Method:** GET
- **Endpoint:** `/posts/:id/comments`
- **Description:** Returns all comments belonging to a specific post.

**Success Response:** `200 OK`

```json
[
  {
    "content": "Nice post!"
  }
]
```

**Error Response:** `404 Not Found` if the post does not exist.

## 5. HTTP Status Codes

| Status Code | Meaning |
|---|---|
| 200 | OK – Request completed successfully |
| 201 | Created – A post or comment was created |
| 404 | Not Found – The requested post does not exist |

## 6. Data Storage

The API uses a JavaScript array called `posts` to store post objects. Each post contains an ID, title, content, and an array of comments.

**Note:** Data is stored in memory and is not permanently saved. All data is lost when the server restarts.
