// const express = require("express");
// const app = express();
// const users = require("./users.json");
// app.get("/", (req, res) => {
//   res.send("Welcome to our website");
// });
// app.get("/users", (req, res) => {
//   return res.json(users);
// });
// app.get("/data", (req, res) => {
//   const html = `
//     <ul>
//         ${users.map((user) => `<li>${user.name}</li>`).join(" ")}
//     </ul>
//     `;
//     res.send(html);
// });
// app.get('/api/users/:id',(req,res)=>{
//     const id =Number (req.params.id);
//     const users=users.find((user)=>user.id==id);
//     return res.json(user)
// })
// app.post('/user',(req,res)=>{
// const newData={
//     "id": 1,
//     "name": "User1",
//     "email": "user1@example.com",
//     "address": "Street 1, City 1",
//     "contact": "9810000001"
//   }
//   fs.appendFile('sample_400_entries.json',newData,(err)=>{
//     console.log(err);
//   })
//   res.send("file updated")
// })
// app.patch('/api/users/:id',(req,res)=>{
    
// })
// app.delete('/api/user/:id',(req,res)=>{
    
// })
// app.post('/api/user/:id', (req, res) => {
//     res.send({
//         id: 404,
//         name: "jyoti",
//         email: "jyotiagrawal88@gmail.com",
//         contact: "987654321"
//     });
// });
// app.listen(3000);




const express = require("express");
const fs = require("fs"); 
const app = express();

app.use(express.json()); 
let users = require("./users.json");
app.get("/", (req, res) => {
  res.send("Welcome to our website");
});
app.get("/users", (req, res) => {
  res.json(users);
});
app.get("/data", (req, res) => {
  const html = `
    <ul>
        ${users.map((user) => `<li>${user.name}</li>`).join("")}
    </ul>
  `;
  res.send(html);
});
app.get("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ message: "User not found" });

  res.json(user);
});


app.post("/api/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
    address: req.body.address,
    contact: req.body.contact,
  };

  users.push(newUser);

  fs.writeFile("./users.json", JSON.stringify(users, null, 2), (err) => {
    if (err) return res.status(500).json({ error: "File error" });

    res.json(newUser);
  });
});


app.put("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((u) => u.id === id);

  if (index === -1) return res.status(404).json({ message: "User not found" });

  users[index] = {
    id: id,
    name: req.body.name,
    email: req.body.email,
    address: req.body.address,
    contact: req.body.contact,
  };

  fs.writeFile("./users.json", JSON.stringify(users, null, 2), () => {
    res.json(users[index]);
  });
});


app.patch("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const user = users.find((u) => u.id === id);

  if (!user) return res.status(404).json({ message: "User not found" });

  if (req.body.name) user.name = req.body.name;
  if (req.body.email) user.email = req.body.email;
  if (req.body.address) user.address = req.body.address;
  if (req.body.contact) user.contact = req.body.contact;

  fs.writeFile("./users.json", JSON.stringify(users, null, 2), () => {
    res.json(user);
  });
});

app.delete("/api/users/:id", (req, res) => {
  const id = Number(req.params.id);

  const newUsers = users.filter((u) => u.id !== id);

  if (newUsers.length === users.length) {
    return res.status(404).json({ message: "User not found" });
  }

  users = newUsers;

  fs.writeFile("./users.json", JSON.stringify(users, null, 2), () => {
    res.json({ message: "User deleted" });
  });
});


app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
