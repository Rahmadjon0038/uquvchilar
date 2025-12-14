const registerform = document.getElementById('registerform');
const myname = document.getElementById('myname');
const myemail = document.getElementById('myemail');
const mypass = document.getElementById('mypass');

registerform.onsubmit = (e) => {
    e.preventDefault()
    const registerdata = {
        name: myname.value,
        email: myemail.value,
        password: mypass.value,
        role: 'admin'
    }

    const register = async () => {

        try {

            const response = await fetch('http://localhost:5000/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(registerdata) }).then((res) => res.json()).then((data) => data)

            if (response.error == 'Bu email avvaldan mavjud ') {
                alert(response.error)
                window.location.href = '../login/login.html'
            }
            else {
                alert(response.message)
                window.location.href = '../login/login.html'

            }



        } catch (err) {
            alert('Nomalum xatolik')
        }



    }

    register()



}