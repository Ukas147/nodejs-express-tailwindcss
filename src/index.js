import express from "express"

const app = express()
const port = 3000

app.use(express.static("public"))

app.get("/", (req, res) => {
	res.send("get ok")
})

app.post("/", (req, res) => {
	res.send("post ok")
})

app.put("/", (req, res) => {
	res.send("put ok")
})

app.delete("/", (req, res) => {
	res.send("delete ok")
})

app.listen(port, () => {
	console.log(`porta ${port} ativada`)
})
