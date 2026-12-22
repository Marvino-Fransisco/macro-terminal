import { TradingViewWidget } from "@/components/shared/trading-view-widget";

const COUNTRIES = "us,eu,gb,jp,ch,ca,au,nz,cn,de,fr,it";

export function CalendarView() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1>Economic calendar</h1>
        <p className="text-muted-foreground">
          Upcoming releases with the forecast and the previous value. The gap between forecast and result often moves
          prices more than the result itself.
        </p>
      </div>
      <TradingViewWidget
        name="events"
        label="Economic calendar"
        config={{ importanceFilter: "0,1", countryFilter: COUNTRIES, isTransparent: true }}
        className="h-[48rem]"
      />
    </div>
  );
}
