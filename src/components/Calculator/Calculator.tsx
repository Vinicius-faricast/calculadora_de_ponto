import * as S from "./styles";
import { NavBar } from "../NavBar/NavBar";
import { Route, Routes } from "react-router";
import { Calculator_in } from "../Calculator_in/Calculator_in";
import { Calculator_out } from "../Calculator_out/Calculator_out";

export const Calculator = () => {

    return (
        <S.Container>
            <S.Header>
                <S.Title>Calculadora de Ponto</S.Title>
                <S.Subtitle>Calcule seu horário de saída</S.Subtitle>
                <NavBar/>
            </S.Header>
            <Routes>
                <Route path="/" element={<Calculator_out/>}/>
                <Route path="/hora_entrada" element={<Calculator_in/>} />
            </Routes>
            
        </S.Container>
    )
}