const loginform = document.querySelector('.loginform');
const myemail = document.getElementById('myemail');
const mypass = document.getElementById('mypass');

loginform.onsubmit = (e) => {
    e.preventDefault()
    const logindata = {
        email: myemail.value,
        password: mypass.value,
    }

    const login = async () => {

        try {

            const response = await fetch('http://localhost:5000/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(logindata) }).then((res) => res.json()).then((data) => data)


            console.log(response.error)
            if (response.error == 'User topilmadi ') {
                alert(response.error)
            }
            else {
                alert(response.message)
                localStorage.setItem('token',response.token)
                localStorage.setItem('role',response.role)

                window.location.href = '../profile/profile.html'
            }



        } catch (err) {
            alert('Nomalum xatolik')
        }



    }

    login()



}