import { useState, useEffect } from "react";
import { PageContainer } from "../../components/MainComponentes";
import { PageArea, SearchArea } from "./styled";
import Api from "../../helpers/Api";
import { Link } from "react-router-dom";
import AdItem from "../../components/partials/AdItem";

const Page = () => {
  const api = Api;
  const [statelist, setStateList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [adList, setAdsList] = useState([]);

  useEffect(() => {
    const getStates = async () => {
      const sList = await api.getState();
      setStateList(sList);
    };
    getStates();
  }, []);

  useEffect(() => {
    const getCategories = async () => {
      const cats = await api.getCategories();
      setCategories(cats);
    };
    getCategories();
  }, []);

  useEffect(() => {
    const getRecentAds = async () => {
      const json = await api.getAds({
        sort: "desc",
        limit: 8,
      });
      setAdsList(json.ads);
    };
    getRecentAds();
  }, []);

  return (
    <>
      <SearchArea>
        <PageContainer>
          <div className="searchBox">
            <form method="GET" action="/ads">
              <input type="texte" name="q" placeholder="o que vc procura?" />
              <select name="state">
                <option value="">Todos os estados</option>
                {statelist.map((s) => (
                  <option key={s.id} value={s.uf}>
                    {s.name}
                  </option>
                ))}
              </select>

              <button>Pesquisar</button>
            </form>
          </div>
          <div className="categoryList">
            {categories.map((i, index) => (
              <Link
                key={i.id}
                to={`/ads?cat=${i.slug}`}
                className="categoryItem"
              >
                <img src={`/assets/categories/${i.slug}.png`} alt="" />
                <span>{i.name}</span>
              </Link>
            ))}
          </div>
        </PageContainer>
      </SearchArea>

      <PageContainer>
        <PageArea>
          <h2> Anúncios Recentes</h2>
          <div className="list">
            {adList.map((i, index) => (
              <AdItem key={index} data={i} />
            ))}
          </div>
          <Link to="/ads" className="seeAllLink">
            Ver todos
          </Link>
          <hr />
          Seja bem-vindo ao nosso universo! Estamos empolgados em apresentar a
          você o mercado de marketplace que mais vende e encanta. Aqui, a
          diversidade é nossa força, e a qualidade, nosso compromisso. Com um
          portfólio repleto de produtos de alta demanda, nos tornamos referência
          para consumidores que buscam variedade e excelência em cada compra.
          <hr />
          Descubra a nossa loja, onde você encontra tudo que precisa! De
          eletrônicos de última geração a itens para o lar, do carro dos sonhos
          ao enxoval do bebê. Nossos produtos variam do novo ao seminovo,
          garantindo qualidade e preços acessíveis. Venha nos visitar e renove
          seu dia a dia!
        </PageArea>
      </PageContainer>
    </>
  );
};

export default Page;
