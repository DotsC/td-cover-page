const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from public directory
app.use(express.static('public'));

// API endpoint to serve text blocks
app.get('/api/textblocks', (req, res) => {
  const textBlocks = [
    {
      id: 1,
      title: "Welcome",
      content: "Welcome to your first Render deployment! This is a simple app serving content from a Node.js backend."
    },
    {
      id: 2,
      title: "About This App",
      content: "This application demonstrates how to build a full-stack app with Node.js, Express, and Tailwind CSS."
    },
    {
      id: 3,
      title: "Backend Architecture",
      content: "The backend is built with Express.js, serving both static files and API endpoints for dynamic content."
    },
    {
      id: 4,
      title: "Frontend Design",
      content: "The UI uses Tailwind CSS for beautiful, responsive styling without writing custom CSS."
    },
    {
      id: 5,
      title: "Deployment",
      content: "This app is designed to deploy seamlessly to Render with zero configuration needed."
    },
    {
      id: 6,
      title: "API Integration",
      content: "The frontend fetches data from the /api/textblocks endpoint, demonstrating client-server communication."
    },
    {
      id: 7,
      title: "Scalability",
      content: "While simple now, this architecture can easily scale to include databases, authentication, and more features."
    },
    {
      id: 8,
      title: "Free Hosting",
      content: "Render's free tier makes it perfect for hobby projects and learning deployments without any cost."
    },
    {
      id: 9,
      title: "Custom Domains",
      content: "Once deployed, you can easily connect your .ie domain to this app through Render's dashboard."
    },
    {
      id: 10,
      title: "Next Steps",
      content: "From here, you can add more features, connect a database, or build out your SaaS idea!"
    }
  ];
  
  res.json(textBlocks);
});

// Health check endpoint for Render
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});