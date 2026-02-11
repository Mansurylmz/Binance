import { useEffect, useState } from "react";

export function useBinanceSocket() {
  const [trades, setTrades] = useState([]);
  

  useEffect(() => {
    const ws = new WebSocket(
      "wss://stream.binance.com:9443/ws/btcusdt@trade"
    );
    

    ws.onmessage = (event) => {
      const data = JSON.parse(event.data);

      const trade = {
        time: new Date(data.T).toLocaleTimeString(),
        price: Number(data.p),
      };

      setTrades((prev) => {
        const updated = [...prev, trade];
        return updated.slice(-50);
      });
    };


    return () => ws.close();
  }, []);

  return { trades };
}
