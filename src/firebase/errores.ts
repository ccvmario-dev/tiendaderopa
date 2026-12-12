// Convierte los códigos de error de Firebase en mensajes claros en español
export function mensajeError(e: unknown): string {
  const codigo = (e as { code?: string })?.code ?? "";
  switch (codigo) {
    case "auth/invalid-credential":
    case "auth/wrong-password":
    case "auth/user-not-found":
      return "Correo o contraseña incorrectos.";
    case "auth/email-already-in-use":
      return "Ese correo ya tiene una cuenta.";
    case "auth/invalid-email":
      return "Escribe un correo válido.";
    case "auth/weak-password":
      return "La contraseña debe tener al menos 6 caracteres.";
    case "auth/too-many-requests":
      return "Demasiados intentos. Espera un momento e inténtalo de nuevo.";
    case "auth/network-request-failed":
      return "Sin conexión. Revisa tu internet.";
    case "permission-denied":
      return "Firebase no te dio permiso. Revisa las reglas de Firestore.";
    default:
      return "Ocurrió un error. Inténtalo de nuevo.";
  }
}
