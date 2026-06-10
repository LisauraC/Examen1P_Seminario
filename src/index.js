const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'OK' });
});

module.exports = app;

if (require.main === module) {
  app.listen(process.env.PORT || 3000);
}