import { useState } from "react";
import { calcHoursAndMinutesTotal, convertTimeStringInNumber, calcExtraCustom } from "./script";
import type { ExtraCustomResult } from "./script";
import { Results } from "../Results/Results";
import * as S from "./styles";

export const Calculator = () => {
    const [horaEntrada, setHoraEntrada] = useState('08:00');
    const [almocoHoras, setAlmocoHoras] = useState('1');
    const [almocoMinutos, setAlmocoMinutos] = useState('0');
    const [cargaHoras, setCargaHoras] = useState('8');
    const [cargaMinutos, setCargaMinutos] = useState('0');
    const [extraMinutos, setExtraMinutos] = useState('0');
    const [horasTotal, setHorasTotal] = useState(0);
    const [minutosTotal, setMinutosTotal] = useState(0);
    const [horaExtraMaxima, setHoraExtraMaxima] = useState(0);
    const [minutosHoraExtraMaxima, setMinutosHoraExtraMaxima] = useState(0);
    const [extraCustom, setExtraCustom] = useState<ExtraCustomResult | null>(null);

    const calcularHoras = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const horaAlmoco = `${almocoHoras.padStart(2, '0')}:${almocoMinutos.padStart(2, '0')}`;
        const cargaHoraria = `${cargaHoras.padStart(2, '0')}:${cargaMinutos.padStart(2, '0')}`;
        const [EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos] = convertTimeStringInNumber(horaEntrada, horaAlmoco, cargaHoraria);

        const [horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima] = calcHoursAndMinutesTotal(EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos)
        setHorasTotal(horasTotal);
        setMinutosTotal(minutosTotal);
        setHoraExtraMaxima(horaExtraMaxima);
        setMinutosHoraExtraMaxima(minutosHoraExtraMaxima);

        // Calcular hora extra customizada
        const extraMin = parseInt(extraMinutos) || 0;
        const custom = calcExtraCustom(horasTotal, minutosTotal, extraMin);
        setExtraCustom(custom);
    }

    return (
        <S.Container>
            <S.Header>
                <S.Title>Calculadora de Ponto</S.Title>
                <S.Subtitle>Calcule seu horário de saída</S.Subtitle>
            </S.Header>
            <S.Form onSubmit={calcularHoras}>
                <S.FieldGroup>
                    <S.Label htmlFor="horaEntrada">Hora de entrada</S.Label>
                    <S.TimeInput
                        type="time"
                        name="horaEntrada"
                        id="horaEntrada"
                        value={horaEntrada}
                        onChange={(e) => setHoraEntrada(e.target.value)}
                        required
                    />
                </S.FieldGroup>

                <S.FieldGroup>
                    <S.Label>Tempo de almoço</S.Label>
                    <S.DurationInputs>
                        <S.NumberInput
                            type="number"
                            min="0"
                            max="4"
                            placeholder="h"
                            value={almocoHoras}
                            onChange={(e) => setAlmocoHoras(e.target.value)}
                            inputMode="numeric"
                        />
                        <S.Separator>:</S.Separator>
                        <S.NumberInput
                            type="number"
                            min="0"
                            max="59"
                            placeholder="min"
                            value={almocoMinutos}
                            onChange={(e) => setAlmocoMinutos(e.target.value)}
                            inputMode="numeric"
                        />
                    </S.DurationInputs>
                </S.FieldGroup>

                <S.FieldGroup>
                    <S.Label>Carga horária</S.Label>
                    <S.DurationInputs>
                        <S.NumberInput
                            type="number"
                            min="0"
                            max="12"
                            placeholder="h"
                            value={cargaHoras}
                            onChange={(e) => setCargaHoras(e.target.value)}
                            inputMode="numeric"
                        />
                        <S.Separator>:</S.Separator>
                        <S.NumberInput
                            type="number"
                            min="0"
                            max="59"
                            placeholder="min"
                            value={cargaMinutos}
                            onChange={(e) => setCargaMinutos(e.target.value)}
                            inputMode="numeric"
                        />
                    </S.DurationInputs>
                </S.FieldGroup>

                <S.FieldGroup>
                    <S.Label>Minutos extra (opcional)</S.Label>
                    <S.NumberInput
                        type="number"
                        min="0"
                        max="180"
                        placeholder="min"
                        value={extraMinutos}
                        onChange={(e) => setExtraMinutos(e.target.value)}
                        inputMode="numeric"
                        style={{ maxWidth: '120px' }}
                    />
                </S.FieldGroup>

                <S.SubmitButton type="submit">Calcular</S.SubmitButton>
            </S.Form>

            {horasTotal > 0 && <Results 
                horasTotal={horasTotal} 
                minutosTotal={minutosTotal} 
                horaExtraMaxima={horaExtraMaxima} 
                minutosHoraExtraMaxima={minutosHoraExtraMaxima}
                extraCustom={extraCustom}
            />}
        </S.Container>
    )
}