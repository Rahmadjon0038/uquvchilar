const username = document.getElementById('name')
const email = document.getElementById('email')
const role = document.getElementById('role')

const getMe = async () => {
    try {

        const token = localStorage.getItem('token')

        const reponse = await fetch('http://localhost:5000/api/auth/me', {
            headers: {
                Authorization: token
            }
        }).then((res) => res.json())
            .then((data) => data)

        username.textContent =  reponse.user.name
        email.textContent =  reponse.user.email
        role.textContent = reponse.user.role

    } catch (err) {
        console.log('Xatolik', err)
    }
}

getMe()