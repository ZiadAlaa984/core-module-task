const path = require("path");
const fs = require("fs/promises");
const http = require("http");

const usersPath = path.resolve("./users.json");

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  res.setHeader("Content-Type", "application/json");

  try {
    // Read users
    const usersData = await fs.readFile(usersPath, "utf-8");
    const users = JSON.parse(usersData);

    // POST: Create user
    if (url === "/user" && method === "POST") {
      let body = "";

      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", async () => {
        try {
          const user = JSON.parse(body);
          const { name, email, age } = user;

          if (!name || !email) {
            res.statusCode = 400;
            res.end(JSON.stringify({ msg: "All fields are required" }));
            return;
          }

          const userExist = users.find((u) => u.email === email);

          if (userExist) {
            res.statusCode = 409;
            res.end(JSON.stringify({ msg: "Email already exists" }));
            return;
          }
          const id = Date.now();

          const newUser = { ...user, id };

          users.push(newUser);

          await fs.writeFile(usersPath, JSON.stringify(users));

          res.statusCode = 201;
          res.end(
            JSON.stringify({
              msg: "Created user successfully",
              newUser,
            }),
          );
        } catch (error) {
          res.statusCode = 400;
          res.end(JSON.stringify({ msg: "Invalid JSON body" }));
        }
      });

      return;
    }

    // GET: Get all users or one user
    if (url === "/user" && method === "GET") {
      res.statusCode = 200;
      res.end(JSON.stringify(users));
      return;
    }

    if (url.startsWith("/user/") && method === "GET") {
      const id = url.split("/")[2];

      const user = users.find((u) => String(u.id) === id);

      if (!user) {
        res.statusCode = 404;
        res.end(JSON.stringify({ msg: "User not found" }));
        return;
      }

      res.statusCode = 200;
      res.end(JSON.stringify(user));
      return;
    }

    // DELETE: Delete user
    if (url.startsWith("/user/") && method === "DELETE") {
      const id = url.split("/")[2];

      const user = users.find((u) => String(u.id) === id);

      if (!user) {
        res.statusCode = 404;
        res.end(JSON.stringify({ msg: "User not found" }));
        return;
      }

      const data = users.filter((u) => String(u.id) !== id);

      await fs.writeFile(usersPath, JSON.stringify(data));

      res.statusCode = 200;
      res.end(JSON.stringify({ msg: "User deleted successfully" }));
      return;
    }

    // PATCH: Update user
    if (url.startsWith("/user/") && method === "PATCH") {
      const id = url.split("/")[2];

      const user = users.find((u) => String(u.id) === id);

      if (!user) {
        res.statusCode = 404;
        res.end(JSON.stringify({ msg: "User not found" }));
        return;
      }

      let body = "";

      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", async () => {
        try {
          const { name, email, age } = JSON.parse(body);

          if (!name && !email && !age) {
            res.statusCode = 400;
            res.end(
              JSON.stringify({
                msg: "name or email to update",
              }),
            );
            return;
          }

          if (
            email &&
            users.some((u) => u.email === email && String(u.id) !== id)
          ) {
            res.statusCode = 409;
            res.end(JSON.stringify({ msg: "Email already exists" }));
            return;
          }

          user.name = name ?? user.name;
          user.email = email ?? user.email;
          user.age = age ?? user.age;

          await fs.writeFile(usersPath, JSON.stringify(users, null, 2));

          res.statusCode = 200;
          res.end(
            JSON.stringify({
              msg: "User updated successfully",
              user,
            }),
          );
        } catch (error) {
          res.statusCode = 400;
          res.end(JSON.stringify({ msg: "Invalid JSON body" }));
        }
      });

      return;
    }

    // Route not found
    res.statusCode = 404;
    res.end(JSON.stringify({ msg: "Route not found" }));
  } catch (error) {
    console.error(error);
  }
});

server.listen(4000, () => {
  console.log("Server started on localhost:4000");
});
