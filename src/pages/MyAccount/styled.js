import styled from "styled-components";

export const PageContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px 20px;
`;

export const PageTitle = styled.h2`
  margin-bottom: 25px;
  font-size: 26px;
  color: #222;
`;

export const PageArea = styled.div`
  display: flex;
  gap: 30px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Card = styled.div`
  flex: 1;
  min-width: 320px;
  background-color: #fff;
  border-radius: 12px;
  padding: 22px;
  box-shadow: 0 6px 15px rgba(0, 0, 0, 0.08);

  h3 {
    margin-bottom: 15px;
    font-size: 20px;
    color: #333;
  }

  p {
    margin-bottom: 8px;
    font-size: 16px;
    color: #555;
  }
`;

export const AdsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const AdItem = styled.div`
  padding: 12px;
  border-radius: 8px;
  background-color: #f7f7f7;
  display: flex;
  justify-content: space-between;
  align-items: center;

  strong {
    font-size: 16px;
    color: #333;
  }

  span {
    font-size: 14px;
    color: #777;
  }
`;
