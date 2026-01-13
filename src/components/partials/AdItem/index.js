import { Item } from "./styled";
import { Link } from "react-router-dom";

const AdItem = ({ data }) => {
  let price = "";

  if (data.price.priceNegotiable) {
    price = "Preço Negociavel";
  } else {
    price = `R$ ${data.price.value}`;
  }

  return (
    <Item>
      <Link to={`/ad/${data.id}`}>
        <div className="itemImage">
          <img src={data.images[0]} alt={data.title} />
        </div>

        <div className="itemInfo">
          <div className="itemName">{data.title}</div>
          <div className="itemPrice">R$ {price}</div>
        </div>
      </Link>
    </Item>
  );
};

export default AdItem;
