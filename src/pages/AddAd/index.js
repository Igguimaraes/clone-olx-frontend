import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  PageContainer,
  PageTitle,
  ErrorMensage,
} from "../../components/MainComponentes";
import { PageArea } from "./styled";
import useApi from "../../helpers/Api";
import { formatPrice } from "../../components/FormatPrice/formatPrice";

const AddAd = () => {
  const api = useApi;
  const fileField = useRef();
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  // valor VISUAL (R$ 12,32)
  const [priceMask, setPriceMask] = useState("");

  // valor REAL enviado ao backend (12.32)
  const [priceValue, setPriceValue] = useState("");

  const [priceNegotiable, setPriceNegotiable] = useState(false);
  const [desc, setDesc] = useState("");
  const [disabled, setDisable] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const getCategories = async () => {
      const cats = await api.getCategories();
      setCategories(cats);
    };
    getCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setDisable(true);
    setError("");
    let errors = [];

    if (!title.trim()) {
      errors.push("sem título");
    }

    if (!categories) {
      errors.push("sem categoria");
    }

    if (errors.length === 0) {
      const fData = new FormData();
      fData.append("title", title);
      fData.append("price", priceValue);
      fData.append("priceng", priceNegotiable);
      fData.append("desc", desc);
      fData.append("cat", category);

      if (fileField.current.files.length > 0) {
        for (let i = 0; i < fileField.current.files.length; i++) {
          fData.append("img", fileField.current.files[i]);
        }

        const json = await api.AddAd(fData);

        if (!json.error) {
          navigate(`/ad/${json.id}`);
          return;
        } else {
          setError(json.error);
        }
      }
    } else {
      setError(errors.join("\n"));
    }
  };

  const maskPrice = (e) => {
    const rawValue = e.target.value;

    // remove tudo que não for número
    const numeric = rawValue.replace(/\D/g, "");

    // converte para decimal real (centavos)
    const value = (Number(numeric) / 100).toFixed(2);

    // atualiza valor REAL (sem máscara)
    setPriceValue(value);

    // atualiza valor VISUAL (com máscara)
    setPriceMask(
      Number(value).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })
    );
  };

  return (
    <PageContainer>
      <PageTitle>Poste um anúncio</PageTitle>
      <PageArea>
        {error && <ErrorMensage>{error}</ErrorMensage>}

        <form onSubmit={handleSubmit}>
          <label className="area">
            <div className="area--title">Titulo</div>
            <div className="area--input">
              <input
                type="text"
                disabled={disabled}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>
          </label>
          <label className="area">
            <div className="area--title">categoria</div>
            <div className="area--input">
              <select
                disabled={disabled}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option></option>
                {categories &&
                  categories.map((i) => (
                    <option key={i.id} value={i.id}>
                      {i.name}
                    </option>
                  ))}
              </select>
            </div>
          </label>
          <label className="area">
            <div className="area--title">Preço</div>
            <div className="area--input">
              <input
                type="text"
                value={priceMask}
                onChange={maskPrice}
                placeholder="R$ 0,00"
                disabled={disabled || priceNegotiable}
              />
            </div>
          </label>
          <label className="area">
            <div className="area--title">Preço Negociavel</div>
            <div className="area--input">
              <input
                type="checkbox"
                disabled={disabled}
                checked={priceNegotiable}
                onChange={(e) => setPriceNegotiable(!priceNegotiable)}
              />
            </div>
          </label>

          <label className="area">
            <div className="area--title">Descrição</div>
            <div className="area--input">
              <textarea
                disabled={disabled}
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
              ></textarea>
            </div>
          </label>

          <label className="area">
            <div className="area--title">Imagens ( 1 ou mais)</div>
            <div className="area--input">
              <input type="file" disabled={disabled} ref={fileField} multiple />
            </div>
          </label>

          <label className="area">
            <div className="area--title"></div>
            <div className="area--input" disabled={disabled}>
              <button disabled={disabled}>Adicionar anúncio</button>
            </div>
          </label>
        </form>
      </PageArea>
    </PageContainer>
  );
};

export default AddAd;
