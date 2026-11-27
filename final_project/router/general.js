const express = require('express');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();


public_users.post("/register", (req,res) => {
  //Write your code here
  const username = req.body.username;
  const password = req.body.password;

  // Check for missing username or password
  if (!username || !password) {
      return res.status(400).json({
          message: "Username and password are required."
      });
  }

  // Check if username already exists
  if (users[username]) {
      return res.status(409).json({
          message: "Username already exists."
      });
  }

  // Register the new user
  users[username] = {
      username: username,
      password: password
  };

  return res.status(201).json({
      message: "User registered successfully."
  });
});

// Get the book list available in the shop
public_users.get('/',function (req, res) {
  //Write your code here
  return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
    //Write your code here
    let isbn = req.params.isbn;
    if (Object.hasOwn(books, isbn)) {
        return res.status(200).json(books[isbn]);
    } else {
        res.status(404).json({error: "Not Found"});
    }

});
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
  //Write your code here
    for (const isbn of Object.keys(books)) {
        if (books[isbn].author === req.params.author) {
            return res.status(200).json(books[isbn]);
        }
    }

    res.status(404).json({error: "Not Found"});
});

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
  //Write your code here
  for (const isbn of Object.keys(books)) {
    if (books[isbn].title === req.params.title) {
        return res.status(200).json(books[isbn]);
    }
}

res.status(404).json({error: "Not Found"});
});

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    //Write your code here
    let isbn = req.params.isbn;
    if (Object.hasOwn(books, isbn)) {
        return res.status(200).json(books[isbn].reviews);
    } else {
        res.status(404).json({error: "Not Found"});
    }

});

module.exports.general = public_users;
