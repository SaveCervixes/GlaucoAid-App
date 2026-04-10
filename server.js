const express = require('express');
const path = require('path');

const app = express(); // ✅ create app FIRST

const PORT = process.env.PORT || 3000;

// allow JSON requests
app.use(express.json());

// serve static files
app.use(express.static(__dirname));

// homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// clinic search API
app.get('/api/clinics', (req, res) => {
  const location = req.query.location || "";

  const clinics = [
    { name: "Korle Bu Teaching Hospital", location: "Accra" },
    { name: "37 Military Hospital", location: "Accra" },
    { name: "Trust Hospital", location: "Osu" }
  ];

  res.json(
    clinics.filter(c =>
      c.location.toLowerCase().includes(location.toLowerCase())
    )
  );
});

// booking API
app.post('/api/book', (req, res) => {
  const { name, clinic, date } = req.body;

  res.json({
    message: `✅ Appointment booked for ${name} at ${clinic} on ${date}`
  });
});

// start server ONLY ONCE
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
