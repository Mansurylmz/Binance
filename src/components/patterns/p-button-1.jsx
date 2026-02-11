import { Button } from "@/components/ui/button";

export function Pattern({ trades }) {

  
  const latestTrade=(trades[trades.length -1]);
  

  return (
    <Button>
      {latestTrade ? latestTrade.price : "Loading..."}
    </Button>
  );
}
