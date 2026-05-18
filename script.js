
        function checkPassword() {

            // Get password value
            let password = document.getElementById("password").value;

            // Get result paragraph
            let result = document.getElementById("result");

            // Check password strength
            if (password.length < 6) {
                result.textContent = "Weak Password";
            }
            else if (password.length >= 6 && password.length <= 10) {
                result.textContent = "Medium Password";
            }
            else {
                result.textContent = "Strong Password";
            }

            // Bonus challenge
            if (
                password.includes("!") ||
                password.includes("@")
            ) {
                result.textContent += " + Special Character";
            }
        }
    