import { useParams, Link, Outlet } from "react-router-dom";
import { useQuery } from "react-query";
import styled from "styled-components";

interface InfoData {
  id: string;
  name: string;
  symbol: string;
  rank: number;
  description: string;
  open_source: boolean;
  started_at: string;
  proof_type: string;
}

interface PriceData {
  quotes: {
    USD: {
      price: number;
      market_cap: number;
      percent_change_24h: number;
    };
  };
}

const fetchCoinInfo = (coinId: string) =>
  fetch(`https://api.coinpaprika.com/v1/coins/${coinId}`).then((res) => res.json());

const fetchCoinPrice = (coinId: string) =>
  fetch(`https://api.coinpaprika.com/v1/tickers/${coinId}`).then((res) => res.json());

const Title = styled.h1``;
const Loader = styled.span``;

export default function Coin() {
  const { coinId } = useParams<{ coinId: string }>();

  const { isLoading: infoLoading, data: infoData } = useQuery<InfoData>(
    ["info", coinId],
    () => fetchCoinInfo(coinId!)
  );

  const { isLoading: priceLoading, data: priceData } = useQuery<PriceData>(
    ["price", coinId],
    () => fetchCoinPrice(coinId!)
  );

  const loading = infoLoading || priceLoading;

  return (
    <div>
      {loading ? (
        <Loader>Loading...</Loader>
      ) : (
        <>
          <Title>{infoData?.name}</Title>
          <p>Rank: {infoData?.rank}</p>
          <p>Price: ${priceData?.quotes.USD.price.toFixed(2)}</p>
          <p>Description: {infoData?.description}</p>

          <div>
            <Link to="price">Price</Link>
            <Link to="chart">Chart</Link>
          </div>

          <Outlet />
        </>
      )}
    </div>
  );
}
