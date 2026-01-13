import styled from "styled-components";

export const Item = styled.div`
  background-color: #fff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  a {
    display: block;
    text-decoration: none;
    color: #000;
    height: 100%;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 18px rgba(0, 0, 0, 0.12);
  }

  .itemImage {
    width: 100%;
    height: 180px;
    background-color: #f2f2f2;
    overflow: hidden;
  }

  .itemImage img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .itemInfo {
    padding: 12px;
  }

  .itemName {
    font-size: 15px;
    font-weight: 600;
    color: #333;
    margin-bottom: 6px;
    line-height: 1.3;
  }

  .itemPrice {
    font-size: 16px;
    font-weight: bold;
    color: #27ae60;
  }
`;
