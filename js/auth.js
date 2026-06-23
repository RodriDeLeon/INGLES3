// ==============================
// REGISTRO
// ==============================

const registerForm =
    document.getElementById(
        'registerForm'
    );

if(registerForm){

    registerForm.addEventListener(
        'submit',
        e => {

            e.preventDefault();

            const name =
                document.getElementById(
                    'name'
                ).value.trim();

            const email =
                document.getElementById(
                    'registerEmail'
                ).value.trim().toLowerCase();

            const password =
                document.getElementById(
                    'registerPassword'
                ).value;

            const user = {

                name,
                email,
                password

            };

            localStorage.setItem(
                'user',
                JSON.stringify(user)
            );

            alert(
                'Cuenta creada correctamente.'
            );

            window.location.href =
                'login.html';

        }
    );

}


// ==============================
// LOGIN
// ==============================

const loginForm =
    document.getElementById(
        'loginForm'
    );

if(loginForm){

    loginForm.addEventListener(
        'submit',
        e => {

            e.preventDefault();

            const email =
                document.getElementById(
                    'email'
                ).value.trim().toLowerCase();

            const password =
                document.getElementById(
                    'password'
                ).value;

            let storedUser = null;

            try{

                storedUser =
                    JSON.parse(
                        localStorage.getItem(
                            'user'
                        )
                    );

            }
            catch(error){

                console.warn(
                    'Usuario inválido en localStorage:',
                    error
                );

            }

            if(

                storedUser &&
                storedUser.email === email &&
                storedUser.password === password

            ){

                alert(
                    'Bienvenido ' +
                    storedUser.name
                );

                localStorage.setItem(
                    'loggedIn',
                    true
                );

                window.location.href =
                    'index.html';

            } else {

                alert(
                    'Credenciales incorrectas.'
                );

            }

        }
    );

}
