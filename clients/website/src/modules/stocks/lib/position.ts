const PERCENT = 100;

export type PositionInput = {
  account?: string | undefined;
  risk?: string | undefined;
  entry?: string | undefined;
  stop?: string | undefined;
  target?: string | undefined;
};

export type PositionPlan = {
  isLong: boolean;
  shares: number;
  cost: number;
  accountShare: number;
  loss: number;
  riskPerShare: number;
  gain: number | null;
  rewardToRisk: number | null;
};

const positive = (text: string | undefined): number | null => {
  const value = Number(text);

  return text !== undefined && text.trim() !== "" && Number.isFinite(value) && value > 0 ? value : null;
};

export function planPosition(input: PositionInput): PositionPlan | null {
  const [account, risk, entry, stop] = [input.account, input.risk, input.entry, input.stop].map(positive);

  if (!account || !risk || !entry || !stop || entry === stop) {
    return null;
  }

  const isLong = stop < entry;
  const riskPerShare = Math.abs(entry - stop);
  const shares = Math.floor((account * risk) / PERCENT / riskPerShare);
  const target = positive(input.target);
  const reward = target === null ? null : isLong ? target - entry : entry - target;

  return {
    isLong,
    shares,
    cost: shares * entry,
    accountShare: (PERCENT * shares * entry) / account,
    loss: shares * riskPerShare,
    riskPerShare,
    gain: reward === null ? null : shares * reward,
    rewardToRisk: reward === null ? null : reward / riskPerShare,
  };
}
