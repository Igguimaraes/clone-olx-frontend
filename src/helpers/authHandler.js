import Cookies from "js-cookie";

// Salva login
export const doLogin = (token, rememberPassword = false) => {
  // mesmo que token não seja verificado
  Cookies.set("token", token || "fake-token", {
    expires: rememberPassword ? 30 : undefined,
  });
};

// Remove login
export const doLogout = () => {
  Cookies.remove("token");
};

// Verifica login (não vai validar token no backend)
export const isLogged = () => {
  return !!Cookies.get("token");
};
