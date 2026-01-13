import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { PageContainer } from "../../components/MainComponentes";
import { PageArea, Fake, OtherArea, BreadChumb } from "./styled";
import { Slide } from "react-slideshow-image";
import AdItem from "../../components/partials/AdItem";
import "react-slideshow-image/dist/styles.css";

import Api from "../../helpers/Api";

const AdPage = () => {
  const api = Api;
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [adInfo, setAdInfo] = useState({});
  const [stateList, setStateList] = useState([]);

  useEffect(() => {
    const loadStates = async () => {
      const list = await api.getState();
      setStateList(list);
    };
    loadStates();
  }, []);

  useEffect(() => {
    const getAdInfo = async (id) => {
      const json = await api.getAd(id, true);
      setAdInfo(json);
      setLoading(false);
      console.log("Ad info completo", json);
    };
    if (id) {
      getAdInfo(id);
    }
  }, [id]);

  const formatDate = (date) => {
    let cDate = new Date(date);

    let monsths = [
      "janeiro",
      "fevereiro",
      "março",
      "abril",
      "maio",
      "junho",
      "julho",
      "agosto",
      "setembro",
      "outubro",
      "novembro",
      "dezembro",
    ];
    let cDay = cDate.getDate();
    let Cmonth = cDate.getMonth();
    let cYear = cDate.getFullYear();

    return `${cDay} de ${monsths[Cmonth]} de ${cYear}`;
  };

  return (
    <PageContainer>
      {adInfo.category && adInfo.state && (
        <BreadChumb>
          você está aqui:
          <Link to="/">Home</Link> /
          <Link to={`/ads?state=${adInfo.state}`}>{adInfo.state}</Link>/
          <Link to={`/ads?state=${adInfo.state}&cat=${adInfo.category}`}>
            {adInfo.category}
          </Link>
          /{adInfo.title}
        </BreadChumb>
      )}

      <PageArea>
        <div className="leftSide">
          <div className="box">
            <div className="adImage">
              {loading && <Fake height={350} />}

              {!loading && adInfo.images && adInfo.images.length > 1 && (
                <Slide
                  autoplay={true}
                  duration={3000}
                  transitionDuration={500}
                  arrows={true}
                >
                  {adInfo.images.map((img, index) => (
                    <div key={index} className="each-slide">
                      <img
                        src={img}
                        alt=""
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = "/assets/no-image.jpg";
                        }}
                      />
                    </div>
                  ))}
                </Slide>
              )}

              {!loading && adInfo.images && adInfo.images.length === 1 && (
                <div className="each-slide">
                  <img
                    src={adInfo.images[0]}
                    alt=""
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/assets/no-image.jpg";
                    }}
                  />
                </div>
              )}
            </div>

            <div className="adInfo">
              <div className="adName">
                {loading && <Fake height={20} />}
                {adInfo.title && <h2>{adInfo.title}</h2>}
                {adInfo.createdAt && (
                  <small>criado em: {formatDate(adInfo.createdAt)} </small>
                )}
              </div>

              <div className="adDescription">
                {loading && <Fake height={100} />}
                {adInfo.description}
                <hr />
                {adInfo.views && <small>Visualizações: {adInfo.views}</small>}
              </div>
            </div>
          </div>
        </div>
        <div className="rightSide">
          <div className="box box--padding">
            {loading && <Fake height={20} />}
            {adInfo.price && (
              <div className="price">
                Valor:{" "}
                <span>
                  {adInfo.price.priceNegotiable
                    ? "Negociável"
                    : adInfo.price.value
                    ? `R$ ${adInfo.price.value}`
                    : "Não informado"}
                </span>
              </div>
            )}
          </div>

          {loading && <Fake height={50} />}

          {adInfo.userInfo && (
            <>
              {adInfo.userInfo && (
                <a
                  href={`https://wa.me/55${adInfo.userInfo.phone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contactSellerLink"
                >
                  Fale com o vendedor no WhatsApp
                </a>
              )}

              {adInfo.userInfo && (
                <div className="box box--padding sellerBox">
                  <img
                    src={adInfo.userInfo.avatar}
                    alt={adInfo.userInfo.name}
                    className="sellerAvatar"
                  />

                  <div className="sellerInfo createdBy">
                    <strong>{adInfo.userInfo.name}</strong>
                    <small>Número de contato: {adInfo.userInfo.phone} </small>
                    <small> Estado: {adInfo.userInfo.state} </small>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </PageArea>
      <OtherArea>
        {adInfo.other && (
          <>
            <h2>Outras Ofertas do vendedor</h2>
            <div className="list">
              {adInfo.other.map((i, index) => (
                <AdItem key={index} data={i} />
              ))}
            </div>
          </>
        )}
      </OtherArea>
    </PageContainer>
  );
};

export default AdPage;
