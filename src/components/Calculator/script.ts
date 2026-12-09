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
  (EHoras: number, EMinutos: number, AHoras: number, AMinutos: number, CHoras: number, CMinutos: number): [number, number]
}

export const calcHoursAndMinutesTotal: calcHoursAndMinutesTotalFn = (EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos) => {
  let horasTotal = EHoras + AHoras + CHoras;
  let minutosTotal = EMinutos + AMinutos + CMinutos;

  if (minutosTotal >= 60) {
    horasTotal += (EMinutos + AMinutos + CMinutos) / 60;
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


  return [horasTotal, minutosTotal];
}


// form.addEventListener("submit", (e) => {
//   e.preventDefault();


//   let horasTotal = EHoras + AHoras + CHoras;
//   let minutosTotal = EMinutos + AMinutos + CMinutos;

//   if (minutosTotal >= 60) {
//     horasTotal += (EMinutos + AMinutos + CMinutos) / 60;
//     minutosTotal = (EMinutos + AMinutos + CMinutos) % 60;
//   }

//   if (horasTotal > 24) {
//     horasTotal = horasTotal - 24;
//   }

//   let horaExtraMaxima = horasTotal + 1;
//   let minutosHoraExtraMaxima = minutosTotal + 12;

//   if (minutosHoraExtraMaxima >= 60) {
//     horaExtraMaxima += minutosHoraExtraMaxima / 60;
//     minutosHoraExtraMaxima = minutosHoraExtraMaxima % 60;
//   }

//   console.log("horas: ");
//   console.log(parseInt(horasTotal));
//   console.log("--------");
//   console.log("minutos: ");
//   console.log(minutosTotal);
//   console.log("--------");
//   console.log("horas com extra: ");
//   console.log(parseInt(horaExtraMaxima));
//   console.log("minutos com extra: ");
//   console.log(minutosHoraExtraMaxima);
// });
