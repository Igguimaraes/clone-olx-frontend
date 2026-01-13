import { useState } from "react";
import {
  PageContainer,
  PageTitle,
  ErrorMensage,
} from "../../components/MainComponentes";
import { PageArea } from "./styled";
import Api from "../../helpers/Api";
import { doLogin } from "../../helpers/authHandler";

const SignIn = () => {
  const api = Api;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberPassowrd, setRememberPassword] = useState(false);
  const [disabled, setDisable] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDisable(true);
    setError("");

    const json = await api.login(email, password);

    if (json.error) {
      setError(json.error);
      setDisable(false);
    } else {
      doLogin(json.token, rememberPassowrd);
      window.location.href = "/";
    }
    setDisable(false);
  };
  return (
    <PageContainer>
      <PageTitle>Login</PageTitle>
      <PageArea>
        {error && <ErrorMensage>{error}</ErrorMensage>}

        <form onSubmit={handleSubmit}>
          <label className="area">
            <div className="area--title">E-mail</div>
            <div className="area--input">
              <input
                type="email"
                disabled={disabled}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </label>
          <label className="area">
            <div className="area--title">Senha</div>
            <div className="area--input">
              <input
                type="password"
                disabled={disabled}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </label>
          <label className="area">
            <div className="area--title">lembrar Senha</div>
            <div className="area--input">
              <input
                type="checkbox"
                disabled={disabled}
                value={rememberPassowrd}
                onChange={() => setRememberPassword(!rememberPassowrd)}
              />
            </div>
          </label>
          <label className="area">
            <div className="area--title"></div>
            <div className="area--input" disabled={disabled}>
              <button disabled={disabled}>Fazer Login</button>
            </div>
          </label>
        </form>
      </PageArea>
    </PageContainer>
  );
};

export default SignIn;
