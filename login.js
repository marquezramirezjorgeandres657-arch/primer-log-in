// 1. Definimos las credenciales válidas
const USUARIO_VALIDO = "alumno2026";
const CONTRASENA_VALIDA = "admin1234";

// 2. Capturamos el formulario desde el HTML
const formulario = document.getElementById("formularioLogin");

// 3. Escuchamos cuando el usuario hace clic en el botón de enviar (submit)
formulario.addEventListener("submit", function(event) {
  // Evitamos que la página intente recargarse sola
  event.preventDefault();

  // 4. Extraemos los valores de las cajas de texto usando .value
  const txtUsuario = document.getElementById("usuario").value.trim();
  const txtContrasena = document.getElementById("contrasena").value;

  // 5. Evaluamos si los datos ingresados coinciden con las condiciones fijadas
  if (txtUsuario === USUARIO_VALIDO && txtContrasena === CONTRASENA_VALIDA) {
    alert("¡Inicio de sesión exitoso! Redirigiendo...");
    
    // Redirección a la página principal (puedes cambiarlo por 'dashboard.html' o cualquier enlace)
    window.location.href = "https://github.com"; 
  } else {
    // Si falla, mostramos una alerta de error
    alert("Usuario o contraseña incorrectos. Por favor, inténtalo de nuevo.");
  }
});