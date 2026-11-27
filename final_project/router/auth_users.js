const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();
const JWT_SECRET = "SUPER_SECRET_CODE"

let users = [];

const isValid = (username)=>{ //returns boolean
//write code to check is the username is valid
}

const authenticatedUser = (username,password)=>{ //returns boolean
//write code to check if username and password match the one we have in records.
}

//only registered users can login
regd_users.post("/login", (req,res) => {
  //Write your code here
  const username = req.body.username;
  const password = req.body.password;

  // Check for missing credentials
  if (!username || !password) {
      return res.status(400).json({
          message: "Username and password are required."
      });
  }

  // Check whether the user exists
  const user = users[username];

  if (!user) {
      return res.status(401).json({
          message: "Invalid username or password."
      });
  }

  // Validate password
  if (user.password !== password) {
      return res.status(401).json({
          message: "Invalid username or password."
      });
  }

  // Generate JWT
  const token = jwt.sign(
      { username: username },
      JWT_SECRET,
      { expiresIn: '1h' }
  );

  // Save JWT in the user's session
  req.session.accessToken = token;

  return res.status(200).json({
      message: "Login successful.",
      accessToken: token
  });
});

regd_users.put("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;
    const review = req.query.review;

    // Verify that the book exists
    if (!books[isbn]) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    // Check that a review was provided
    if (!review) {
        return res.status(400).json({
            message: "Review is required."
        });
    }

    // Retrieve the JWT from the session
    const token = req.session.accessToken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized."
        });
    }

    // Decode the JWT to get the username
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                message: "Invalid or expired token."
            });
        }

        const username = decoded.username;

        // Add or update the user's review
        books[isbn].reviews[username] = review;

        return res.status(200).json({
            message: "Review successfully added/updated.",
            isbn: isbn,
            username: username,
            review: review
        });
    });
});

// Delete a book review
regd_users.delete("/auth/review/:isbn", (req, res) => {
    const isbn = req.params.isbn;

    // Check whether the book exists
    if (!books[isbn]) {
        return res.status(404).json({
            message: "Book not found."
        });
    }

    // Retrieve JWT from session
    const token = req.session.accessToken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized."
        });
    }

    // Verify JWT and retrieve username
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                message: "Invalid or expired token."
            });
        }

        const username = decoded.username;

        // Check whether this user has a review
        if (!books[isbn].reviews[username]) {
            return res.status(404).json({
                message: "No review found for this user."
            });
        }

        // Delete only this user's review
        delete books[isbn].reviews[username];

        return res.status(200).json({
            message: "Review successfully deleted."
        });
    });
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
module.exports.JWT_SECRET = JWT_SECRET;
