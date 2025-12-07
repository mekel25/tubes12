document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector(".auth-form");
    const userTypeSelect = document.getElementById("userType");
    const emailLabel = document.getElementById("emailLabel");
    const showPasswordBtn = document.querySelector(".show-password");
    const passwordInput = document.getElementById("password");

    // ==========================================================
    // 1. UBAH LABEL EMAIL / NIM SESUAI ROLE
    // ==========================================================
    userTypeSelect.addEventListener("change", () => {
        if (userTypeSelect.value === "admin") {
            emailLabel.textContent = "Email Admin";
            document.getElementById("email").placeholder = "admin@himatro.ac.id";
        } else {
            emailLabel.textContent = "Email atau NIM";
            document.getElementById("email").placeholder = "contoh: 12345678@himatro.ac.id";
        }
    });

    // ==========================================================
    // 2. SHOW/HIDE PASSWORD
    // ==========================================================
    showPasswordBtn.addEventListener("click", () => {
        const type = passwordInput.type === "password" ? "text" : "password";
        passwordInput.type = type;

        showPasswordBtn.querySelector("i").classList.toggle("fa-eye");
        showPasswordBtn.querySelector("i").classList.toggle("fa-eye-slash");
    });

    // ==========================================================
    // 3. LOGIN HANDLER
    // ==========================================================
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value.trim();
        let userType = document.getElementById("userType").value;

        if (!email || !password) {
            alert("Email dan password tidak boleh kosong!");
            return;
        }

        try {
            const response = await fetch("backend/login.php", {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: `email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}&role=${userType}`
            });

            const data = await response.json();
            console.log("LOGIN RESPONSE:", data);

            if (data.status !== "success") {
                if (data.status === "wrong_password") {
                    alert("Password salah!");
                } else if (data.status === "not_found") {
                    alert("Akun tidak ditemukan!");
                } else {
                    alert("Terjadi kesalahan!");
                }
                return;
            }

            // ====================================================
            // SIMPAN SESSION
            // ====================================================
            sessionStorage.setItem("user_id", data.user_id);
            sessionStorage.setItem("userName", data.first_name);
            sessionStorage.setItem("userNIM", data.nim);
            sessionStorage.setItem("role", data.role);

            // ====================================================
            // REDIRECT
            // ====================================================
            if (data.role === "admin") {
                window.location.href = "dashboard/admin/dashboard.php";
            } else {
                window.location.href = "dashboard/user/dashboard.php";
            }

        } catch (error) {
            console.error(error);
            alert("Gagal terhubung ke server.");
        }
    });

});
