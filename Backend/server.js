const app = require("./app")
require("./src/config/db")

const PORT = 3000

app.listen(PORT, () => {
    console.log(`Puji Tuhan server berjalan di port ${PORT}`)
})