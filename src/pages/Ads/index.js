import { useState, useEffect, useRef } from "react";
import { PageContainer } from "../../components/MainComponentes";
import { PageArea } from "./styled";
import Api from "../../helpers/Api";
import { useLocation, useNavigate } from "react-router-dom";
import AdItem from "../../components/partials/AdItem";

const Page = () => {
  const api = Api;
  const location = useLocation();
  const navigate = useNavigate();

  const debounceRef = useRef(null);
  const firstLoad = useRef(true);

  const [q, setQ] = useState("");
  const [state, setState] = useState("");
  const [cat, setCat] = useState("");

  const [adsTotal, setAdsTotal] = useState(0);
  const [stateList, setStateList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [ads, setAds] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageCount, setPageCount] = useState(0);

  const LIMIT = 9;

  /* =========================
     GARANTE PAGE NA URL
     ========================= */
  useEffect(() => {
    if (!firstLoad.current) return;

    const params = new URLSearchParams(location.search);

    if (!params.get("page")) {
      params.set("page", "1");
      navigate({ search: params.toString() }, { replace: true });
    }

    firstLoad.current = false;
  }, [location.search, navigate]);

  /* =========================
     URL → STATE
     ========================= */
  useEffect(() => {
    const params = new URLSearchParams(location.search);

    setQ(params.get("q") || "");
    setState(params.get("state") || "");
    setCat(params.get("cat") || "");
  }, [location.search]);

  /* =========================
     ATUALIZA URL
     ========================= */
  const updateQuery = (values) => {
    const params = new URLSearchParams(location.search);

    Object.entries(values).forEach(([key, value]) => {
      if (!value) {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    params.set("page", "1"); // reset página ao filtrar

    navigate({ search: params.toString() });
  };

  /* =========================
     SCROLL TO TOP
     ========================= */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.search]);

  /* =========================
     CARREGA ESTADOS
     ========================= */
  useEffect(() => {
    const loadStates = async () => {
      const list = await api.getState();
      setStateList(list);
    };
    loadStates();
  }, []);

  /* =========================
     CARREGA CATEGORIAS
     ========================= */
  useEffect(() => {
    const loadCategories = async () => {
      const list = await api.getCategories();
      setCategories(list);
    };
    loadCategories();
  }, []);

  /* =========================
     BUSCA ANÚNCIOS
     ========================= */
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);

    debounceRef.current = setTimeout(async () => {
      setLoading(true);

      const params = new URLSearchParams(location.search);
      const page = Number(params.get("page")) || 1;

      const json = await api.getAds({
        sort: "desc",
        limit: LIMIT,
        page,
        q: params.get("q") || "",
        state: params.get("state") || "",
        cat: params.get("cat") || "",
      });

      setAds(json.ads || []);
      setAdsTotal(json.total || 0);
      setLoading(false);
    }, 300);

    return () => clearTimeout(debounceRef.current);
  }, [location.search]);

  /* =========================
     TOTAL DE PÁGINAS
     ========================= */
  useEffect(() => {
    setPageCount(Math.ceil(adsTotal / LIMIT));
  }, [adsTotal]);

  const params = new URLSearchParams(location.search);
  const currentPage = Number(params.get("page")) || 1;

  const goToPage = (page) => {
    params.set("page", page);
    navigate({ search: params.toString() });
  };

  return (
    <PageContainer>
      <PageArea>
        <div className="leftSide">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="O que você procura?"
              value={q}
              onChange={(e) => updateQuery({ q: e.target.value })}
            />

            <div className="filterName">Estado:</div>
            <select
              value={state}
              onChange={(e) => updateQuery({ state: e.target.value })}
            >
              <option value="">Todos os estados</option>
              {stateList.map((s) => (
                <option key={s.id} value={s.uf}>
                  {s.name}
                </option>
              ))}
            </select>

            <div className="filterName">Categorias:</div>
            <ul>
              {categories.map((c) => (
                <li
                  key={c.id}
                  className={
                    cat === c.slug ? "categoryItem active" : "categoryItem"
                  }
                  onClick={() => updateQuery({ cat: c.slug })}
                >
                  <img src={`/assets/categories/${c.slug}.png`} alt={c.name} />
                  <span>{c.name}</span>
                </li>
              ))}
            </ul>
          </form>
        </div>

        <div className="rightSide">
          {loading && <div className="loader">Carregando anúncios...</div>}

          {!loading && ads.length === 0 && (
            <div>Nenhum anúncio encontrado.</div>
          )}

          {!loading && ads.length > 0 && (
            <>
              <h2>Resultados</h2>
              <div className="list">
                {ads.map((ad) => (
                  <AdItem key={ad.id} data={ad} />
                ))}
              </div>
            </>
          )}

          {pageCount > 1 && (
            <div className="pagination">
              <button
                disabled={currentPage <= 1}
                onClick={() => goToPage(currentPage - 1)}
              >
                Anterior
              </button>

              <span>
                Página {currentPage} de {pageCount}
              </span>

              <button
                disabled={currentPage >= pageCount}
                onClick={() => goToPage(currentPage + 1)}
              >
                Próximo
              </button>
            </div>
          )}
        </div>
      </PageArea>
    </PageContainer>
  );
};

export default Page;
