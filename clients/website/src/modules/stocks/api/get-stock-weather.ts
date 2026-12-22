import { apiRequest } from "@/modules/backend";
import type { Gauge } from "@/modules/macro";

export const getStockWeather = () => apiRequest<Gauge>("/macro/stock-weather");
