let form = document.querySelector('#loginForm')
let divsContainer = document.getElementById('divsContainer')

let users = []

let showUser = () => {

    divsContainer.textContent = ""
    users.forEach((item, i) => {

        let newDiv = document.createElement("div")
        newDiv.classList.add('alert', "alert-primary", "mt-3")
        let newH2 = document.createElement('h2')
        newH2.innerText = `Name : ${item.name}`
        let newH3 = document.createElement('h3')
        newH3.innerText = `Email :  ${item.email}`

        let button = document.createElement('button')
        button.classList.add('btn', 'btn-danger')
        button.textContent = "Remove User"
        button.addEventListener('click', () => {
            users.splice(i, 1)   
            showUser()            
        })

        let editButton = document.createElement('button')
        editButton.classList.add('btn', 'btn-success')
        editButton.textContent = "Edit User"
        editButton.addEventListener('click', () => {
            let newEmail = prompt("enter new email", item.email)
                users[i].email = newEmail   
                showUser()                   
        })

        newDiv.appendChild(newH2)
        newDiv.appendChild(newH3)
        newDiv.append(button)
        newDiv.append(editButton)

        divsContainer.append(newDiv)
    })
}

form.addEventListener('submit', function (e) {
    e.preventDefault()

    let user = {
        name: e.target[0].value,
        email: e.target[1].value
    }

    users.push(user)
    showUser()
    form.reset()
})