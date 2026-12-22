import Link from "next/link";
import { TradingViewWidget } from "@/components/shared/trading-view-widget";
import { chartSymbol, companyPath } from "@/modules/stocks";

type ChartTileProps = { ticker: string };

export function ChartTile({ ticker }: ChartTileProps) {
  return (
    <div className="flex flex-col gap-1">
      <TradingViewWidget
        name="mini-symbol-overview"
        label={`${ticker} price`}
        config={{ symbol: chartSymbol(ticker), dateRange: "3M", isTransparent: true }}
        className="h-56"
      />
      <Link href={companyPath(ticker)} className="text-sm underline underline-offset-4">
        Open {ticker}
      </Link>
    </div>
  );
}
