import styled from "styled-components";

/* Skeleton */
export const Fake = styled.div`
  background-color: #ddd;
  height: ${(props) => props.height || 20}px;
  border-radius: 4px;
`;

/* =========================
   PAGE AREA
   ========================= */
export const PageArea = styled.div`
  display: flex;
  margin-top: 20px;
  gap: 20px;

  @media (max-width: 900px) {
    flex-direction: column;
  }

  .box {
    background-color: #fff;
    border-radius: 8px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
    margin-bottom: 20px;
  }

  .box--padding {
    padding: 15px;
  }

  /* =========================
     LEFT SIDE
     ========================= */
  .leftSide {
    flex: 1;

    .box {
      display: flex;
      padding: 15px;
      gap: 20px;

      @media (max-width: 768px) {
        flex-direction: column;
      }
    }

    .adImage {
      width: 320px;
      height: 320px;
      background: #000;
      overflow: hidden;
      border-radius: 6px;

      @media (max-width: 768px) {
        width: 100%;
        height: 280px;
      }
    }

    /* slideshow containers */
    .adImage > div,
    .react-slideshow-container,
    .react-slideshow-wrapper,
    .images-wrap {
      height: 100%;
    }

    .each-slide {
      height: 100%;
      display: flex;
    }

    .each-slide img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .adInfo {
      flex: 1;

      .adName {
        margin-bottom: 20px;

        h2 {
          margin: 0;
          margin-bottom: 5px;
        }

        small {
          color: #777;
        }
      }

      .adDescription {
        line-height: 1.5;

        small {
          display: block;
          margin-top: 10px;
          color: #777;
        }
      }
    }
  }

  /* =========================
     RIGHT SIDE
     ========================= */
  .rightSide {
    width: 280px;

    @media (max-width: 900px) {
      width: 100%;
    }

    .price {
      font-size: 16px;

      span {
        display: block;
        margin-top: 5px;
        color: #1e90ff;
        font-size: 28px;
        font-weight: bold;
      }
    }

    .contactSellerLink {
      background-color: #1e90ff;
      color: #fff;
      height: 42px;
      border-radius: 6px;
      display: flex;
      justify-content: center;
      align-items: center;
      text-decoration: none;
      margin-bottom: 20px;
      font-weight: 500;
      transition: 0.2s;

      &:hover {
        opacity: 0.9;
      }
    }

    .sellerBox {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .sellerAvatar {
      width: 55px;
      height: 55px;
      border-radius: 50%;
      object-fit: cover;
    }

    .sellerInfo {
      display: flex;
      flex-direction: column;

      strong {
        font-size: 15px;
      }

      small {
        color: #777;
        margin-top: 3px;
      }
    }
  }
`;

/* =========================
   OTHER ADS
   ========================= */
export const OtherArea = styled.div`
  margin-top: 30px;

  h2 {
    font-size: 20px;
    margin-bottom: 15px;
  }

  .list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 15px;
  }
`;

/* =========================
   BREADCRUMB
   ========================= */
export const BreadChumb = styled.div`
  font-size: 13px;
  margin-top: 20px;
  color: #555;

  a {
    margin: 0 5px;
    text-decoration: underline;
    color: #000;

    &:hover {
      color: #1e90ff;
    }
  }
`;
