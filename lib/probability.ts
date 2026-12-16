export type TrafficLevel = 1 | 2 | 3 | 4;

export interface ProbabilityStep {
  concept: string;
  title: string;
  derivation: string;
  formula: string;
  substitution: string;
  resultText: string;
}

export interface ProbabilityOutput {
  trafficLabel: string;
  onTimePercent: number;
  delayPercent: number;
  withinExtraPercent: number;
  steps: ProbabilityStep[];
}

interface ProbabilityInput {
  totalRuns: number;
  onTimeRuns: number;
  extraSlotRuns: number;
  trafficLevel: TrafficLevel;
  isRealtime: boolean;
}

const TRAFFIC_CONFIG: Record<TrafficLevel, { label: string; factorNum: number }> = {
  1: { label: '원활', factorNum: 95 },
  2: { label: '서행', factorNum: 85 },
  3: { label: '지체', factorNum: 72 },
  4: { label: '정체', factorNum: 58 },
};

export function calculateSuseongProbability(input: ProbabilityInput): ProbabilityOutput {
  const { totalRuns, onTimeRuns, extraSlotRuns, trafficLevel, isRealtime } = input;
  const traffic = TRAFFIC_CONFIG[trafficLevel] || TRAFFIC_CONFIG[1];

  // 사건 A: 평소 배차 시간을 지킬 확률 p
  const p = onTimeRuns / totalRuns;

  // 사건 B: 도로 소통 상태에 따라 제시간에 통과할 확률 q
  const adjustedNum = isRealtime ? Math.min(98, traffic.factorNum + 2) : traffic.factorNum;
  const q = adjustedNum / 100;

  // 두 사건이 동시에 일어날 확률 (p × q)
  const onTimeProb = Number((p * q).toFixed(3));
  const onTimePercent = Number((onTimeProb * 100).toFixed(1));

  // 사건이 일어나지 않을 확률 (1 - p)
  const delayProb = Number((1 - onTimeProb).toFixed(3));
  const delayPercent = Number((delayProb * 100).toFixed(1));

  // 동시에 일어나지 않을 두 사건의 확률 (p + q)
  const extraProb = Number(((extraSlotRuns / totalRuns) * q).toFixed(3));
  const extraPercent = Number((extraProb * 100).toFixed(1));
  const withinExtraProb = Number(Math.min(0.999, onTimeProb + extraProb).toFixed(3));
  const withinExtraPercent = Number((withinExtraProb * 100).toFixed(1));

  const steps: ProbabilityStep[] = [
    {
      concept: '1. 사건이 일어날 확률 (p = a / n)',
      title: '평소 배차 시간을 지킬 확률 (p)',
      derivation:
        '전체 운행 횟수(n)를 일어날 수 있는 모든 경우의 수로 두고, 그중 제시간에 도착한 횟수(a)를 사건이 일어나는 경우의 수로 놓아 중2 확률의 기본 정의(p = a ÷ n)에서 식을 세웠습니다.',
      formula: 'p = \\frac{\\text{제시간 도착 횟수}}{\\text{전체 운행 횟수}}',
      substitution: `p = \\frac{${onTimeRuns}}{${totalRuns}} = ${p.toFixed(2)}`,
      resultText: `전체 ${totalRuns}번 운행 중 ${onTimeRuns}번 제시간에 왔으므로 기본 확률은 ${(p * 100).toFixed(1)}%예요.`,
    },
    {
      concept: '2. 두 사건이 동시에 일어날 확률 (p × q)',
      title: `도로 상태(${traffic.label})까지 고려한 도착 확률`,
      derivation:
        '버스가 예정 시각에 오려면 ① 평소 배차를 지키는 사건(p)과 ② 도로가 막히지 않고 통과하는 사건(q)이 함께 일어나야 하므로, 두 사건이 동시에 일어날 확률 공식(p × q)을 곱해 식을 만들었습니다.',
      formula: '\\text{도착 확률} = p \\times q',
      substitution: `\\frac{${onTimeRuns}}{${totalRuns}} \\times \\frac{${adjustedNum}}{100} = ${onTimeProb}`,
      resultText: `배차 준수(p)와 도로 소통(q)이 동시에 만족될 확률은 ${onTimePercent}%입니다.`,
    },
    {
      concept: '3. 사건이 일어나지 않을 확률 (1 - p)',
      title: '버스가 늦을 확률',
      derivation:
        '버스가 제시간에 도착하는 사건과 늦는 사건은 동시에 일어날 수 없고 둘 중 하나는 반드시 일어나므로 전체 확률은 1입니다. 따라서 전체 1에서 제시간 도착 확률을 빼는 공식(1 - p)으로 지연 확률 식을 구했습니다.',
      formula: '\\text{늦을 확률} = 1 - (\\text{제시간 도착 확률})',
      substitution: `1 - ${onTimeProb} = ${delayProb}`,
      resultText: `전체 확률 1에서 제시간 도착 확률을 빼면 늦을 확률은 ${delayPercent}%예요.`,
    },
    {
      concept: '4. 동시에 일어나지 않을 두 사건의 확률 (p + q)',
      title: '3분 정도 더 기다렸을 때 탈 수 있는 확률',
      derivation:
        '정시에 바로 타는 경우와 조금 늦어 3분 이내에 타는 경우는 서로 겹치지 않고 동시에 일어나지 않는 두 사건이므로, 각 사건의 확률을 더하는 공식(p + q)을 이용해 전체 탑승 가능 확률 식을 도출했습니다.',
      formula: '\\text{탑승 확률} = (\\text{제시간 확률}) + (\\text{3분 내 도착 확률})',
      substitution: `${onTimeProb} + ${extraProb} = ${withinExtraProb}`,
      resultText: `제시간에 올 확률(${onTimePercent}%)과 3분 안에 뒤따라 올 확률(${extraPercent}%)을 더하면 총 ${withinExtraPercent}%입니다.`,
    },
  ];

  return {
    trafficLabel: traffic.label,
    onTimePercent,
    delayPercent,
    withinExtraPercent,
    steps,
  };
}