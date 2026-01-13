import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { isLogged, doLogout } from "../../helpers/authHandler";
import Api from "../../helpers/Api";

import {
  PageContainer,
  PageTitle,
  PageArea,
  Card,
  AdsList,
  AdItem,
} from "./styled";

const MyAccount = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!isLogged()) {
        navigate("/signin");
        return;
      }

      try {
        const jsonAds = await Api.getAds({});
        setAds(jsonAds.ads || []);

        setUser({
          name: "Usuário de Teste",
          email: "teste@teste.com",
          phone: "99999-9999",
          state: "SP",
        });
      } catch (err) {
        console.error(err);
        doLogout();
        navigate("/signin");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [navigate]);

  if (loading) return <p>Carregando...</p>;
  if (!user) return null;

  return (
    <PageContainer>
      <PageTitle>Minha Conta</PageTitle>

      <PageArea>
        {/* DADOS DO USUÁRIO */}
        <Card>
          <h3>Dados Pessoais</h3>
          <p>
            <strong>Nome:</strong> {user.name}
          </p>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Telefone:</strong> {user.phone}
          </p>
          <p>
            <strong>Estado:</strong> {user.state}
          </p>
        </Card>

        {/* ANÚNCIOS */}
        <Card>
          <h3>Meus Anúncios</h3>

          {ads.length === 0 && <p>Nenhum anúncio cadastrado.</p>}

          <AdsList>
            {ads.map((ad) => (
              <AdItem key={ad.id}>
                <strong>{ad.title}</strong>
                <span>ID: {ad.id}</span>
              </AdItem>
            ))}
          </AdsList>
        </Card>
      </PageArea>
    </PageContainer>
  );
};

export default MyAccount;
