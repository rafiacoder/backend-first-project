require('dotenv').config()

const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})
app.get('/status', (req, res) => {
  res.send("Status: OK")
})
app.get('/login', (req, res) => {
  res.send("login here")
})
app.get('/address', (req, res) => {
  res.send("<h1>your address<h1>")
})
app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
