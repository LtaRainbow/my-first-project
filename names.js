
// 1. Load the express package
const express = require('express')

// 2. Create the app object
const app = express()

// 3. Basic route
app.get('/users', (req, res) => {
  res.json({ message: 'All users' })
})

// 4. Route parameter — :id captures a value from the URL path
//    e.g. GET /users/42  →  req.params.id === '42'
app.get('/users/:id', (req, res) => {
  const id = req.params.id
  res.json({ userId: id })
})

// 5. Query parameter — read from ?key=value after the URL
//    e.g. GET /search?term=alice  →  req.query.term === 'alice'
app.get('/search', (req, res) => {
  const term = req.query.term
  res.json({ searching: term })
})

// 6. Start listening for requests
app.listen(3000)
