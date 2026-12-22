import { Alert } from "bokman-ui/alert";
import { AlertDescription } from "bokman-ui/alert-description";
import { AlertTitle } from "bokman-ui/alert-title";

type PriceNoticeProps = { isConnected: boolean };

export function PriceNotice({ isConnected }: PriceNoticeProps) {
  if (isConnected) {
    return null;
  }

  return (
    <Alert>
      <AlertTitle>Share prices are not connected</AlertTitle>
      <AlertDescription>
        Set TIINGO_API_KEY on the backend to see prices here. A free Tiingo account gives daily closing prices.
      </AlertDescription>
    </Alert>
  );
}
