const fs = require('fs');
const path = require('path');

function writeBookDetails(details) {
  const filePath = path.join(process.cwd(), 'book-details.txt');

  const content = `
Book Details
============
Title     : ${details.title}
Author    : ${details.author}
Publisher : ${details.publisher}
`;

  fs.writeFileSync(filePath, content.trim());
}

module.exports = { writeBookDetails };
