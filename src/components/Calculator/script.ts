export const convertTimeStringInNumber = (InputHoraEntrada: string, InputHoraAlmoco: string, InputHoraCarga: string) => {
  const EHoras = Number(InputHoraEntrada.slice(0, 2));
  const EMinutos = Number(InputHoraEntrada.slice(3));

  const AHoras = Number(InputHoraAlmoco.slice(0, 2));
  const AMinutos = Number(InputHoraAlmoco.slice(3));

  const CHoras = Number(InputHoraCarga.slice(0, 2));
  const CMinutos = Number(InputHoraCarga.slice(3));

  return [EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos];
}

interface calcHoursAndMinutesTotalFn {
  (EHoras: number, EMinutos: number, AHoras: number, AMinutos: number, CHoras: number, CMinutos: number): [number, number, number, number]
}

export const calcHoursAndMinutesTotal: calcHoursAndMinutesTotalFn = (EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos) => {
  let horasTotal = EHoras + AHoras + CHoras;
  let minutosTotal = EMinutos + AMinutos + CMinutos;
  
  if (minutosTotal >= 60) {
    horasTotal += Math.trunc(minutosTotal / 60);
    minutosTotal = minutosTotal % 60;
  }

  if (horasTotal > 24) {
    horasTotal = horasTotal - 24;
  }

  // 1h30 extra = 90 minutos
  let horaExtraMaxima = horasTotal + 1;
  let minutosHoraExtraMaxima = minutosTotal + 30;

  if (minutosHoraExtraMaxima >= 60) {
    horaExtraMaxima += Math.trunc(minutosHoraExtraMaxima / 60);
    minutosHoraExtraMaxima = minutosHoraExtraMaxima % 60;
  }

  if (horaExtraMaxima > 24) {
    horaExtraMaxima = horaExtraMaxima - 24;
  }

  return [horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima];
}

// Nova função para calcular hora extra customizada
export interface ExtraCustomResult {
  horas: number;
  minutos: number;
}

export const calcExtraCustom = (horasBase: number, minutosBase: number, extraMinutos: number): ExtraCustomResult => {
  let horas = horasBase;
  let minutos = minutosBase + extraMinutos;

  if (minutos >= 60) {
    horas += Math.trunc(minutos / 60);
    minutos = minutos % 60;
  }

  if (horas > 24) {
    horas = horas - 24;
  }

  return { horas, minutos };
}
