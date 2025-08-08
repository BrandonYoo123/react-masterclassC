import { useParams } from "react-router-dom";
import Chart from "react-apexcharts";
import type { ApexOptions } from "apexcharts";
import styled from "styled-components";

const Wrapper = styled.div`
  padding: 20px;
  background-color: ${(props) => props.theme.cardBgColor};
  border-radius: 10px;
`;

const CoinChart = () => {
  const { coinId } = useParams();

  const series = [
    {
      data: [
        {
          x: new Date("2025-08-01"),
          y: [33, 35, 30, 32],
        },
        {
          x: new Date("2025-08-02"),
          y: [32, 34, 29, 31],
        },
        {
          x: new Date("2025-08-03"),
          y: [31, 33, 28, 30],
        },
        {
          x: new Date("2025-08-04"),
          y: [30, 32, 27, 29],
        },
      ],
    },
  ];

  const options: ApexOptions = {
    chart: {
      type: "candlestick",
      height: 350,
    },
    title: {
      text: `${coinId?.toUpperCase()} Candlestick Chart`,
      align: "left",
    },
    xaxis: {
      type: "datetime",
    },
    yaxis: {
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <Wrapper>
      <Chart options={options} series={series} type="candlestick" height={350} />
    </Wrapper>
  );
};

export default CoinChart;
