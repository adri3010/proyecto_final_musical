
const usuarios = [
    {
        email: "afaz@itsqmet.edu.ec",
        password: "123456"
    },
    {
        email: "aalquinga@itsqmet.edu.ec",
        password: "123456"
    },
    {
        email: "viviflores@itsqmet.edu.ec",
        password: "123456"
    },
];

function login() {
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMsg = document.getElementById("error-msg");

    
    errorMsg.textContent = "";

   
    if (!email || !password) {
        errorMsg.textContent = "Por favor, completa todos los campos";
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        errorMsg.textContent = "Formato de correo inválido";
        return;
    }


    
    const passwordRegex = /^[0-9]+$/;
    if (!passwordRegex.test(password)) {
        errorMsg.textContent = "La contraseña debe contener solo números";
        return;
    }

    
    if (password.length < 6) {
        errorMsg.textContent = "La contraseña debe tener al menos 6 dígitos";
        return;
    }

    if (password.length > 10) {
        errorMsg.textContent = "La contraseña no puede tener más de 10 dígitos";
        return;
    }

    
    const userFound = usuarios.find(u => u.email === email);

    
    if (!userFound) {
        errorMsg.textContent = "Correo no registrado";
        return;
    }

    
    if (userFound.password !== password) {
        errorMsg.textContent = "Contraseña incorrecta";
        return;
    }

    
    errorMsg.textContent = "";
    errorMsg.style.color = "green";
    errorMsg.textContent = "✓ Acceso concedido, redirigiendo...";
    
    setTimeout(() => {
        window.location.href = "/pages/inicio.html";
    }, 1500);
}

document.addEventListener("DOMContentLoaded", () => {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const errorMsg = document.getElementById("error-msg");

    
    emailInput.addEventListener("input", () => {
        const email = emailInput.value.trim();
        
        if (email && !email.includes("@")) {
            emailInput.style.borderColor = "#ff4444";
        } else if (email && !email.endsWith("@itsqmet.edu.ec")) {
            emailInput.style.borderColor = "#ffbb33";
        } else if (email && email.endsWith("@itsqmet.edu.ec")) {
            emailInput.style.borderColor = "#ffbb33";
        } else {
            emailInput.style.borderColor = "";
        }
    });

    
    passwordInput.addEventListener("input", () => {
        const password = passwordInput.value;
        
        
        if (!/^[0-9]*$/.test(password)) {
            passwordInput.value = password.replace(/[^0-9]/g, '');
        }
        
        
        if (password.length < 6) {
            passwordInput.style.borderColor = "#ff4444";
        } else if (password.length >= 6 && password.length <= 10) {
            passwordInput.style.borderColor = "#ffbb33";
        } else {
            passwordInput.style.borderColor = "#ffbb33";
        }
    });

    
    passwordInput.addEventListener("keypress", (e) => {
        const charCode = e.which ? e.which : e.keyCode;
        if (charCode < 48 || charCode > 57) { 
            e.preventDefault();
        }
    });
});


const emojis = ["🎵", "🎶", "🎧", "✨", "🎼"];

function crearEmoji() {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    emoji.style.left = Math.random() * 100 + "vw";
    emoji.style.animationDuration = (Math.random() * 3 + 3) + "s";

    document.body.appendChild(emoji);

    setTimeout(() => emoji.remove(), 6000);
}

setInterval(crearEmoji, 300);