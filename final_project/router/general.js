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
// public_users.get('/',function (req, res) {
//   //Write your code here
//   return res.status(200).json(books);
// });

// Get the book list available in the shop
public_users.get('/', async function (req, res) {
    try {
        const bookList = await Promise.resolve(books);
        return res.status(200).json(bookList);
    }
    catch (error) {
        return res.status(500).json({
            error: "Unable to retrieve books."
        });
    }
});

// Get book details based on ISBN
// public_users.get('/isbn/:isbn',function (req, res) {
//     //Write your code here
//     let isbn = req.params.isbn;
//     if (Object.hasOwn(books, isbn)) {
//         return res.status(200).json(books[isbn]);
//     } else {
//         res.status(404).json({error: "Not Found"});
//     }

// });

public_users.get('/isbn/:isbn', async function (req, res) {
    try {
        const isbn = req.params.isbn;
        const book = await Promise.resolve(books[isbn]);

        if (book) {
            return res.status(200).json(book);
        }

        return res.status(404).json({ error: "Not Found" });
    }
    catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get book details based on author
// public_users.get('/author/:author',function (req, res) {
//   //Write your code here
//     for (const isbn of Object.keys(books)) {
//         if (books[isbn].author === req.params.author) {
//             return res.status(200).json(books[isbn]);
//         }
//     }

//     res.status(404).json({error: "Not Found"});
// });

public_users.get('/author/:author', async function (req, res) {
    try {
        const author = req.params.author;

        const book = await Promise.resolve(
            Object.values(books).find(book => book.author === author)
        );

        if (book) {
            return res.status(200).json(book);
        }

        return res.status(404).json({ error: "Not Found" });
    }
    catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
});

// Get all books based on title
// public_users.get('/title/:title',function (req, res) {
//   //Write your code here
//   for (const isbn of Object.keys(books)) {
//     if (books[isbn].title === req.params.title) {
//         return res.status(200).json(books[isbn]);
//     }
// }
// res.status(404).json({error: "Not Found"});
// });

public_users.get('/title/:title', async function (req, res) {
    try {
        const title = req.params.title;

        const book = await Promise.resolve(
            Object.values(books).find(book => book.title === title)
        );

        if (book) {
            return res.status(200).json(book);
        }

        return res.status(404).json({ error: "Not Found" });
    }
    catch (error) {
        return res.status(500).json({ error: "Internal Server Error" });
    }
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
