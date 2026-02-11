import { useBinanceSocket } from "./hooks/useBinanceSocket";
import BtcPriceChart from "./components/btcPriceChart";
import { Pattern } from "./components/patterns/p-button-1"; 

function App() {
  const { trades } = useBinanceSocket();

  return (
    <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
      <div className="bg-slate-800 p-6 rounded-xl w-full max-w-4xl">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold">
            BTCUSDT Live Price
          </h1>

          <Pattern trades={trades} />
        </div>

        

        {trades.length === 0 ? (
          <p>Grafik için veri bekleniyor...</p>
        ) : (
          <BtcPriceChart data={trades} />
        )}
      </div>
    </div>
  );
}

export default App;
