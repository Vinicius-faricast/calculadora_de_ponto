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
    console.log(horasTotal);
    minutosTotal = (EMinutos + AMinutos + CMinutos) % 60;
  }


  if (horasTotal > 24) {
    horasTotal = horasTotal - 24;
  }

  let horaExtraMaxima = horasTotal + 1;
  let minutosHoraExtraMaxima = minutosTotal + 12;

  if (minutosHoraExtraMaxima >= 60) {
    horaExtraMaxima += minutosHoraExtraMaxima / 60;
    minutosHoraExtraMaxima = minutosHoraExtraMaxima % 60;
  }

  if (horaExtraMaxima > 24) {
    horaExtraMaxima = horaExtraMaxima - 24;
  }

  return [horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima];
}
