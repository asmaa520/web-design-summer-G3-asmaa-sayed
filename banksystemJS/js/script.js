
let users = []


function addUser() {
    let id = prompt("Enter user id:")
    let name = prompt("Enter user name:")
    let balance = Number(prompt("Enter user balance:"))

    let newUser = {
        id: id,
        name: name,
        balance: balance
    }

    users.push(newUser)
    console.log(users)
    alert(`User added successfully: ${newUser.name}`)
}


function editUserBalanceById() {
    let id = prompt("Enter user id to edit:")
    let newBalance = Number(prompt("Enter new balance:"))

    let index = users.findIndex((user) => user.id == id)

    if (index == -1) {
        console.log("User not found")
        return
    }

    users[index].balance = newBalance
    alert(`Balance updated successfully for user: ${users[index].name}`)
}


function transferBalance() {
    let fromId = prompt("Enter fromId:")
    let toId = prompt("Enter toId:")
    let amount = Number(prompt("Enter amount:"))

    let fromIndex = users.findIndex((user) => user.id == fromId)
    let toIndex = users.findIndex((user) => user.id == toId)

    if (fromIndex == -1 ) {
        console.log("not found")
        return
    }

    if (users[fromIndex].balance < amount) {
        console.log("fail in balance")
        return
    }

    users[fromIndex].balance -= amount
    users[toIndex].balance += amount

    alert(`Transferred ${amount} from ${users[fromIndex].name} to ${users[toIndex].name}`)
    console.log(users)
}


function deleteUserById() {
    let id = prompt("Enter user id to delete:")

    let index = users.findIndex((user) => user.id == id)

    if (index == -1) {
        console.log("User not found")
        return
    }

    users.splice(index, 1)
    console.log(users)
    alert("User deleted successfully")
}



addUser()
 addUser()
 addUser()

editUserBalanceById()

 transferBalance()

 deleteUserById()