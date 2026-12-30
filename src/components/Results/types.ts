export interface IResults {
    horasTotal: number;
    minutosTotal: number;
    horaExtraMaxima: number;
    minutosHoraExtraMaxima: number;
    extraCustom: { horas: number; minutos: number } | null;
    MensagemEntrada: boolean;
}