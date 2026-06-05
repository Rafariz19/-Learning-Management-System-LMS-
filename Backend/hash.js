const bcrypt = require("bcrypt")

bcrypt.hash("virgo0580", 10)
.then(hash => {
    console.log(hash)
})

//$2b$10$UZm6uFgZBpVnphlR.yWEcewHOZdh9Gw5X6JgQ6u.zanW/jbWx3ED.