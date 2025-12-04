import jsonServer from "json-server";

const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// ✅ Custom route for authentication
server.post("/api/auth", (req, res) => {
  const { username, password } = req.body;

  const db = router.db; // lowdb instance
  const user = db.get("users").find({ username, password }).value();

  if (user) {
    res.status(200).json({
      message: "Login successful!",
      user: { id: user.id, username: user.username },
    });
  } else {
    res.status(401).json({ message: "Invalid username or password" });
  }
});

// Use default JSON Server router
server.use(router);

// Start server
const PORT = 4000;
server.listen(PORT, () => {
  console.log(`\n(◡‿◡) JSON Server running on http://localhost:${PORT}/`);
  console.log(`Endpoints:\n  → /users\n  → /expenses\n  → /api/auth\n`);
});
