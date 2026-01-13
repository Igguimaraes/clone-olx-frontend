import styled from "styled-components";

export const HeaderArea = styled.header`
  background-color: #ffffff;
  border-bottom: 1px solid #e5e5e5;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);

  .container {
    max-width: 1200px;
    margin: auto;
    padding: 15px 20px;

    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  /* =========================
     LOGO
     ========================= */
  .logo a {
    text-decoration: none;
    font-size: 26px;
    font-weight: bold;
    display: flex;
    align-items: center;
  }

  .logo-1 {
    color: #1e90ff;
  }

  .logo-2 {
    color: #000;
    margin-left: 2px;
  }

  .logo-3 {
    color: #555;
    font-size: 18px;
    margin-left: 4px;
    letter-spacing: 1px;
  }

  /* =========================
     NAV
     ========================= */
  nav ul {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 20px;
    margin: 0;
    padding: 0;
  }

  nav a {
    text-decoration: none;
    color: #333;
    font-weight: 500;
    transition: 0.2s;
  }

  nav a:hover {
    color: #1e90ff;
  }

  nav button {
    background: none;
    border: none;
    font-size: 15px;
    cursor: pointer;
    color: #333;
    font-weight: 500;
    transition: 0.2s;
  }

  nav button:hover {
    color: #e74c3c;
  }

  /* =========================
     PRIMARY BUTTON
     ========================= */
  .button {
    background-color: #1e90ff;
    color: #fff !important;
    padding: 8px 16px;
    border-radius: 6px;
    font-weight: 600;
    transition: 0.2s;
  }

  .button:hover {
    background-color: #1873cc;
  }

  /* =========================
     RESPONSIVE
     ========================= */
  @media (max-width: 768px) {
    .container {
      flex-direction: column;
      gap: 15px;
    }

    nav ul {
      flex-wrap: wrap;
      justify-content: center;
      gap: 12px;
    }

    .logo a {
      font-size: 24px;
    }

    .logo-3 {
      font-size: 16px;
    }
  }
`;
