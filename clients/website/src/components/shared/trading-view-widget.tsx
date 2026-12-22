"use client";

import { cn } from "bokman-ui/util";
import { useEffect, useRef, useSyncExternalStore } from "react";

const DARK_QUERY = "(prefers-color-scheme: dark)";

const subscribe = (onChange: () => void) => {
  const query = matchMedia(DARK_QUERY);

  query.addEventListener("change", onChange);

  return () => query.removeEventListener("change", onChange);
};

type TradingViewWidgetProps = {
  name:
    | "advanced-chart"
    | "events"
    | "financials"
    | "forex-heat-map"
    | "hotlists"
    | "market-quotes"
    | "mini-symbol-overview"
    | "stock-heatmap"
    | "timeline";
  label: string;
  config: Record<string, unknown>;
  className: string;
};

export function TradingViewWidget({ name, label, config, className }: TradingViewWidgetProps) {
  const container = useRef<HTMLDivElement>(null);
  const settings = JSON.stringify(config);

  const isDark = useSyncExternalStore(
    subscribe,
    () => matchMedia(DARK_QUERY).matches,
    () => null,
  );

  useEffect(() => {
    const element = container.current;

    if (!element || isDark === null) {
      return;
    }

    const theme = isDark ? "dark" : "light";
    const size = name === "advanced-chart" ? { autosize: true } : { width: "100%", height: "100%" };
    const options = { ...JSON.parse(settings), ...size, theme, colorTheme: theme, locale: "en" };

    const timer = setTimeout(() => {
      const target = document.createElement("div");
      const script = document.createElement("script");

      target.className = "tradingview-widget-container__widget h-full";
      script.src = `https://s3.tradingview.com/external-embedding/embed-widget-${name}.js`;
      script.async = true;
      script.textContent = JSON.stringify(options);
      element.replaceChildren(target, script);
    });

    return () => {
      clearTimeout(timer);
      element.replaceChildren();
    };
  }, [isDark, name, settings]);

  return (
    <figure className="flex flex-col gap-1">
      <div role="region" aria-label={label} className={cn("min-w-0 overflow-hidden border bg-base", className)}>
        <div ref={container} className="tradingview-widget-container h-full" />
      </div>
      <figcaption className="text-xs text-muted-foreground">
        <a
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener nofollow"
          className="underline-offset-4 hover:underline"
        >
          {label} by TradingView
        </a>
      </figcaption>
    </figure>
  );
}
