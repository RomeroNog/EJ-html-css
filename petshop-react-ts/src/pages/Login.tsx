import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "../styles/loginStyle.module.css";

const usuarios = ["admin", "user", "guest"];
const senhas = ["123", "user123", "guest123"];

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const navigate = useNavigate();

  const validarLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const indice = usuarios.findIndex((u) => u === username);
    if (indice !== -1 && senhas[indice] === password) {
      navigate("/home"); // antes era "/", o que voltava pro próprio login
    } else {
      alert("Usuário ou senha incorretos. Tente novamente.");
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginContainer}>
        <div className={styles.imageContainer}>
          <img src="/imgLogin/petshop_central.avif" alt="petshop central" />
        </div>
        <div className={styles.loginContent}>
          <h2>Login</h2>
          <form onSubmit={validarLogin}>
            <label htmlFor="username">Usuário</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <br />
            <label htmlFor="password">Senha</label>
            <br />
            <input
              type={mostrarSenha ? "text" : "password"}
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <img
              src={mostrarSenha ? "/imgLogin/corte-de-olho.png" : "/imgLogin/olho_A.png"}
              alt="Mostrar senha"
              className={styles.olho}
              onClick={() => setMostrarSenha(!mostrarSenha)}
            />
            <button type="submit">Login</button>
          </form>
        </div>
      </div>

      <div className={styles.caixaLogins}>
        <div className={styles.listaLogins}>
          <h3>Logins Válidos</h3>
          <ul className={styles.lista}>
            <li className={styles.usuario}>
              <div className={styles.imgUsuario}>
                <img src="/imgLogin/pata-de-cachorro.png" alt="Patinha" />
              </div>
              <div className={styles.textoUsuario}>
                <p>Usuário: admin</p>
                <p>Senha: 123</p>
              </div>
            </li>
            <li className={styles.usuario}>
              <div className={styles.imgUsuario}>
                <img src="/imgLogin/pata-de-cachorro.png" alt="Patinha" />
              </div>
              <div className={styles.textoUsuario}>
                <p>Usuário: user</p>
                <p>Senha: user123</p>
              </div>
            </li>
            <li className={styles.usuario}>
              <div className={styles.imgUsuario}>
                <img src="/imgLogin/pata-de-cachorro.png" alt="Patinha" />
              </div>
              <div className={styles.textoUsuario}>
                <p>Usuário: guest</p>
                <p>Senha: guest123</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
