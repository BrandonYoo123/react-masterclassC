import { useParams, Outlet, Link, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet";
import styled from "styled-components";

const Container = styled.div`
  padding: 20px;
  max-width: 480px;
  margin: 0 auto;
`;

const Header = styled.header`
  height: 10vh;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Title = styled.h1`
  font-size: 36px;
  color: ${(props) => props.theme.accentColor};
`;

const HomeButton = styled(Link)`
  text-decoration: none;
  color: ${(props) => props.theme.textColor};
  border: 1px solid ${(props) => props.theme.accentColor};
  padding: 5px 10px;
  border-radius: 5px;
`;

const Coin = () => {
  const { coinId } = useParams();
  const location = useLocation() as { state?: { name: string } };

  return (
    <Container>
      <Helmet>
        <title>{location.state?.name || "Coin Detail"}</title>
      </Helmet>
      <Header>
        <Title>{location.state?.name || coinId}</Title>
        <HomeButton to="/">Home</HomeButton>
      </Header>
      <Outlet />
    </Container>
  );
};

export default Coin;
