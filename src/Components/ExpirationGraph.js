import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import { LineChart } from "@mui/x-charts/LineChart";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import "../index.css";

function longCall(n, x, p, s) {
  return s < x ? -n * p : n * (s - x - p);
}

function shortCall(n, x, p, s) {
  return s < x ? n * p : -n * (s - x - p);
}

function longPut(n, x, p, s) {
  return s < x ? n * (x - s - p) : -n * p;
}

function shortPut(n, x, p, s) {
  return s < x ? -n * (x - s - p) : n * p;
}

function longStock(s, x, n = 1) {
  return n * (s - x);
}

function shortStock(s, x, n = 1) {
  return n * (x - s);
}

const ExpirationGraph = () => {
  const [strategies, setStrategies] = useState([
    { id: 1, name: "Strategy 1", calls: [], puts: [], stocks: [] },
  ]);

  const addStrategy = () => {
    setStrategies((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: `Strategy ${prev.length + 1}`,
        calls: [],
        puts: [],
        stocks: [],
      },
    ]);
  };

  const updateStrategy = (id, type, data) => {
    setStrategies((prev) =>
      prev.map((strategy) =>
        strategy.id === id
          ? { ...strategy, [type]: [...strategy[type], data] }
          : strategy
      )
    );
  };

  const resetStrategy = (id) => {
    setStrategies((prev) =>
      prev.map((strategy) =>
        strategy.id === id
          ? { ...strategy, calls: [], puts: [], stocks: [] }
          : strategy
      )
    );
  };

  const deleteStrategy = (id) => {
    setStrategies((prev) =>
      prev
        .filter((strategy) => strategy.id !== id)
        .map((strategy, index) => ({
          ...strategy,
          id: index + 1,
          name: `Strategy ${index + 1}`,
        }))
    );
  };

  const calculateChartData = (strategy) => {
    const { calls, puts, stocks } = strategy;

    const strikePrices = [
      ...calls.map((call) => Number(call.strikePrice)),
      ...puts.map((put) => Number(put.strikePrice)),
      ...stocks.map((stock) => Number(stock.strikePrice) || 0),
    ];

    const uniquePoints = [
      ...new Set([
        Math.min(...strikePrices) - 20,
        ...strikePrices,
        Math.max(...strikePrices) + 20,
      ]),
    ].sort((a, b) => a - b);

    const points = uniquePoints.map((s) => {
      let totalProfitLoss = 0;

      totalProfitLoss += calls.reduce((acc, call) => {
        const { number, strikePrice, premium, position } = call;
        return (
          acc +
          (position === "Long"
            ? longCall(Number(number), Number(strikePrice), Number(premium), s)
            : shortCall(
                Number(number),
                Number(strikePrice),
                Number(premium),
                s
              ))
        );
      }, 0);

      totalProfitLoss += puts.reduce((acc, put) => {
        const { number, strikePrice, premium, position } = put;
        return (
          acc +
          (position === "Long"
            ? longPut(Number(number), Number(strikePrice), Number(premium), s)
            : shortPut(Number(number), Number(strikePrice), Number(premium), s))
        );
      }, 0);

      totalProfitLoss += stocks.reduce((acc, stock) => {
        const { number, strikePrice, position } = stock;
        return (
          acc +
          (position === "Long"
            ? longStock(s, Number(strikePrice), Number(number) || 1)
            : shortStock(s, Number(strikePrice), Number(number) || 1))
        );
      }, 0);

      return [s, totalProfitLoss];
    });

    return points;
  };

  const calculateBreakEvenPoints = (chartData) => {
    const breakEvenPoints = [];

    for (let i = 1; i < chartData.length; i++) {
      const [s1, p1] = chartData[i - 1];
      const [s2, p2] = chartData[i];

      if ((p1 < 0 && p2 >= 0) || (p1 >= 0 && p2 < 0)) {
        const breakEven = s1 + ((0 - p1) * (s2 - s1)) / (p2 - p1);
        breakEvenPoints.push(breakEven.toFixed(2));
      }
    }

    return breakEvenPoints;
  };

  return (
    <div className="home">
      <Header />
      <Sidebar
        strategies={strategies}
        setStrategies={setStrategies}
        addStrategy={addStrategy}
        updateStrategy={updateStrategy}
      />
      <div style={{ marginTop: 80, marginLeft: 260, padding: "20px" }}>
        {strategies.map((strategy) => {
          const chartData = calculateChartData(strategy);
          const breakEvenPoints = calculateBreakEvenPoints(chartData);

          return (
            <div key={strategy.id} style={{ marginTop: 40 }}>
              <h3>{strategy.name}</h3>
              <LineChart
                xAxis={[{ data: chartData.map(([s]) => s) }]} // x-coordinates
                series={[
                  {
                    color: "#e15759",
                    curve: "linear",
                    data: chartData.map(([_, profitLoss]) => profitLoss), // y-coordinates
                    label: `Profit/Loss for ${strategy.name}`,
                  },
                ]}
                width={800}
                height={400}
              />
              <Typography variant="body1" color="textSecondary">
                Break-Even Points: {breakEvenPoints.length > 0 ? breakEvenPoints.join(", ") : "None"}
              </Typography>
              <div style={{ marginTop: 16 }}>
                <Button
                  onClick={() => resetStrategy(strategy.id)}
                  variant="contained"
                  color="warning"
                  sx={{ marginRight: 2 }}
                >
                  Reset Strategy
                </Button>
                <Button
                  onClick={() => deleteStrategy(strategy.id)}
                  variant="contained"
                  color="error"
                >
                  Delete Strategy
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExpirationGraph;
