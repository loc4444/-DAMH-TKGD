const loginForm = document.getElementById("loginForm");

if(loginForm){

    loginForm.addEventListener("submit", function(e){

        e.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();

        let user = JSON.parse(localStorage.getItem("user"));

        if(!user){
            alert("Chưa có tài khoản");
            return;
        }

        if(
            email === user.email &&
            password === user.password
        ){

            alert("Đăng nhập thành công");

            window.location.href = "home.html";

        }
        else{

            alert("Sai tài khoản hoặc mật khẩu");

        }

    });

}
function togglePassword(){

    let input=document.getElementById("password");

    if(input.type==="password"){

        input.type="text";

    }

    else{

        input.type="password";

    }

}
const registerForm = document.getElementById("registerForm");

if(registerForm){

    registerForm.addEventListener("submit", function(e){

        e.preventDefault();

        let fullname = document.getElementById("fullname").value.trim();
        let email = document.getElementById("regEmail").value.trim();
        let password = document.getElementById("regPassword").value.trim();
        let confirm = document.getElementById("confirmPassword").value.trim();

        if(fullname === ""){
            alert("Vui lòng nhập họ tên");
            return;
        }

        if(email === ""){
            alert("Vui lòng nhập email");
            return;
        }

        if(password === ""){
            alert("Vui lòng nhập mật khẩu");
            return;
        }

        if(password !== confirm){
            alert("Mật khẩu xác nhận không đúng");
            return;
        }

        // Lưu LocalStorage
        const user = {
            fullname: fullname,
            email: email,
            password: password
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Đăng ký thành công!");

        window.location.href = "login.html";

    });

}
const forgotForm = document.getElementById("forgotForm");

if (forgotForm) {

    forgotForm.addEventListener("submit", function (e) {

        e.preventDefault();

        let email = document.getElementById("forgotEmail").value.trim();

        if (email === "") {

            alert("Please enter your email.");

            return;

        }

        let user = JSON.parse(localStorage.getItem("user"));

        if (!user) {

            alert("No account has been registered.");

            return;

        }

        if (email !== user.email) {

            alert("Email not found.");

            return;

        }

        alert("Reset link has been sent to:\n\n" + email);

        window.location.href = "login.html";

    });

}