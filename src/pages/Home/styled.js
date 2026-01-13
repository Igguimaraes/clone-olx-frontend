import styled from "styled-components";

export const SearchArea = styled.div`
  background-color: #ddd;
  border-bottom: 1px solid #ccc;
  padding: 20px 0;

  .searchBox {
    background-color: #9bb83c;
    padding: 20px 15px;
    border-radius: 5px;
    box-shadow: 1px 1px 0.3 rgba(0, 0, 0, 0.2);

    form {
      display: flex;
      gap: 10px;

      input,
      select {
        height: 40px;
        border: 0;
        border-radius: 5px;
        outline: 0;
        font-size: 15px;
        color: #000;
        padding: 0 10px;
      }

      input {
        flex: 1;
      }

      select {
        width: 120px;
      }

      button {
        background-color: #49aeef;
        border: 0;
        border-radius: 5px;
        color: #fff;
        height: 40px;
        padding: 0 20px;
        cursor: pointer;
      }

      @media (max-width: 768px) {
        flex-direction: column;

        input,
        select,
        button {
          width: 100%;
        }
      }
    }
  }

  .categoryList {
    display: flex;
    flex-wrap: wrap;
    margin-top: 20px;

    .categoryItem {
      width: 25%;
      display: flex;
      align-items: center;
      color: #000;
      text-decoration: none;
      height: 50px;
      margin-bottom: 10px;

      img {
        width: 45px;
        height: 45px;
        margin-right: 10px;
      }

      &:hover {
        color: #666;
      }

      @media (max-width: 768px) {
        width: 50%;
      }

      @media (max-width: 480px) {
        width: 100%;
      }
    }
  }
`;

export const PageArea = styled.div`
  h2 {
    font-size: 22px;
    margin-bottom: 15px;
  }

  .list {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 20px;

    @media (max-width: 1024px) {
      grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 768px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 480px) {
      grid-template-columns: 1fr;
    }
  }

  .seeAllLink {
    color: #000;
    text-decoration: none;
    font-weight: bold;
    display: inline-block;
    margin: 20px 0;
  }

  hr {
    margin: 25px 0;
  }
`;
