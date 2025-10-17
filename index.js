const express = require("express");
const path = require("path");
const isOdd = require("is-odd");
const isEven = require("is-even");

// Create 3 separate Express apps
const appHome = express();
const appAbout = express();
const appContact = express();

appHome.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "cob.html"));
});
appHome.listen(3000, () => {
  console.log("COB WEBSITE running at http://localhost:3000");
});

appAbout.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "cot.html"));
});
appAbout.listen(3001, () => {
  console.log("COT WEBSITE running at http://localhost:3001");
});

// Serve contact.html and number route on localhost:3002
appContact.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "evenorod.html"));
});

// Handle number input (e.g., http://localhost:3002/2)
appContact.get("/:num", (req, res) => {
  const num = parseInt(req.params.num);

  if (isNaN(num)) {
    return res.send("<h1>Invalid number</h1>");
  }

  let result;
  if (isEven(num)) {
    result = `<h1>The number ${num} is <span style='color:blue'>even</span>.</h1>`;
  } else if (isOdd(num)) {
    result = `<h1>The number ${num} is <span style='color:red'>odd</span>.</h1>`;
  }

  res.send(`
    <html>
      <head><title>Even or Odd Checker</title></head>
      <body style="font-family:sans-serif;text-align:center;margin-top:50px;">
        ${result}
        <p><a href="/">Go back</a></p>
      </body>
    </html>
  `);
});

appContact.listen(3002, () => {
  console.log("evenorodd running at http://localhost:3002");
});
