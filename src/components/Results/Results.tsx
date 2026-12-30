import type { IResults } from "./types";

import * as S from "./styles";

export const Results = ({ horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima, extraCustom, MensagemEntrada }: IResults) => {
    const formatTime = (h: number, m: number) => `${h < 10 ? `0${h}` : h}:${m < 10 ? `0${m}` : m}`;

    return (
        <S.ResultsContainer>
            <S.ResultTitle>Resultados</S.ResultTitle>
            <S.ResultRow>
                <S.ResultLabel>{MensagemEntrada ? "Saída normal" : "Entrada normal"}</S.ResultLabel>
                <S.ResultValueHighlight>{formatTime(horasTotal, minutosTotal)}</S.ResultValueHighlight>
            </S.ResultRow>
            <S.ResultRow>
                <S.ResultLabel>{MensagemEntrada ? "Saída com 1h30 extra (máx.)" : "Entrada com 1h30 extra (máx.)"}</S.ResultLabel>
                <S.ResultValueMax>{formatTime(horaExtraMaxima, minutosHoraExtraMaxima)}</S.ResultValueMax>
            </S.ResultRow>
            {extraCustom && (
                <S.ResultRow>
                    <S.ResultLabel>{MensagemEntrada ? "Saída com extra customizado" : "Entrada com extra customizado"}</S.ResultLabel>
                    <S.ResultValueCustom>{formatTime(extraCustom.horas, extraCustom.minutos)}</S.ResultValueCustom>
                </S.ResultRow>
            )}
        </S.ResultsContainer>
    )
}