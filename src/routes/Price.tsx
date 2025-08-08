import { useParams } from "react-router-dom";
import styled from "styled-components";

const PriceBox = styled.div`
  background-color: ${(props) => props.theme.cardBgColor};
  color: ${(props) => props.theme.textColor};
  padding: 30px;
  border-radius: 10px;
  font-size: 24px;
  text-align: center;
`;

const Price = () => {
  const { coinId } = useParams();
  const fakePrice = "42.00";

  return (
    <PriceBox>
      💰 {coinId?.toUpperCase()} Price: ${fakePrice}
    </PriceBox>
  );
};

export default Price;
