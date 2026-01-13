import styled from "styled-components";

export const PageArea = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;

  /* =========================
     LEFT SIDE - FILTERS
     ========================= */
  .leftSide {
    width: 260px;
    background-color: #fff;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    height: fit-content;
  }

  .leftSide form {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .leftSide input,
  .leftSide select {
    width: 100%;
    padding: 10px;
    border-radius: 6px;
    border: 1px solid #ddd;
    font-size: 14px;
    outline: none;
  }

  .leftSide input:focus,
  .leftSide select:focus {
    border-color: #1e90ff;
  }

  .filterName {
    font-size: 14px;
    font-weight: 600;
    margin-top: 10px;
  }

  .leftSide ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  .categoryItem {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 8px;
    margin-top: 6px;
    border-radius: 6px;
    cursor: pointer;
    transition: 0.2s;
  }

  .categoryItem img {
    width: 24px;
    height: 24px;
  }

  .categoryItem span {
    font-size: 14px;
  }

  .categoryItem:hover {
    background-color: #f2f6ff;
  }

  .categoryItem.active {
    background-color: #1e90ff;
    color: #fff;
  }

  /* =========================
     RIGHT SIDE - LIST
     ========================= */
  .rightSide {
    flex: 1;
  }

  .rightSide h2 {
    font-size: 22px;
    margin-bottom: 15px;
  }

  .list {
    display: flex;
    flex-wrap: wrap;
    margin: -10px;
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 20px;
  }

  .loader {
    padding: 30px;
    text-align: center;
    font-size: 16px;
  }

  /* =========================
     PAGINATION
     ========================= */
  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 15px;
    margin: 30px 0;
  }

  .pagination button {
    padding: 8px 14px;
    border-radius: 6px;
    border: 1px solid #ddd;
    background-color: #fff;
    cursor: pointer;
    font-size: 14px;
    transition: 0.2s;
  }

  .pagination button:hover:not(:disabled) {
    background-color: #1e90ff;
    color: #fff;
    border-color: #1e90ff;
  }

  .pagination button:disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* =========================
     RESPONSIVE
     ========================= */
  @media (max-width: 768px) {
    flex-direction: column;

    .leftSide {
      width: 100%;
    }

    .list {
      justify-content: center;
    }
  }
`;
