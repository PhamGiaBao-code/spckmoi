document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.querySelector('[name="name"]').value;
    const email = document.querySelector('[name="email"]').value;
    const password = document.querySelector('[name="password"]').value;
    const confirm = document.querySelector('[name="confirm_password"]').value;

    if(!name || !email || !password || !confirm){
        alert("Nhập đầy đủ!");
        return;
    }

    if(password !== confirm){
        alert("Sai mật khẩu!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    if(users.find(u => u.email === email)){
        alert("Email tồn tại!");
        return;
    }

    users.push({name, email, password});
    localStorage.setItem("users", JSON.stringify(users));

    alert("Đăng ký thành công!");
    window.location.href = "login.html";
});