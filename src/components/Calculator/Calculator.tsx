import { useState } from "react";
import { calcHoursAndMinutesTotal, convertTimeStringInNumber } from "./script";
import { Results} from "../Results/Results";

export const Calculator = () => {
    const [horaEntrada, setHoraEntrada] = useState('0');
    const [horaAlmoco, setHoraAlmoco] = useState('0');
    const [cargaHoraria, setCargaHoraria] = useState('0');
    const [horasTotal, setHorasTotal] = useState(0);
    const [minutosTotal, setMinutosTotal] = useState(0);
    const [horaExtraMaxima, setHoraExtraMaxima] = useState(0);
    const [minutosHoraExtraMaxima, setMinutosHoraExtraMaxima] = useState(0);

    const calcularHoras = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const [EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos] = convertTimeStringInNumber(horaEntrada, horaAlmoco, cargaHoraria);

        const [horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima] = calcHoursAndMinutesTotal(EHoras, EMinutos, AHoras, AMinutos, CHoras, CMinutos)
        setHorasTotal(horasTotal);
        setMinutosTotal(minutosTotal);
        setHoraExtraMaxima(horaExtraMaxima);
        setMinutosHoraExtraMaxima(minutosHoraExtraMaxima)

    }

    return (
        <>
            <h1>Calculadora de ponto</h1>
            <h1>Teste</h1>
            <form action="" id="form" onSubmit={(e) => calcularHoras(e)}>
                <label htmlFor="horaEntrada">Horas entrada</label>
                <input type="time" name="horaEntrada" onChange={(e) => setHoraEntrada(e.target.value)} id="horaEntrada" required />
                <label htmlFor="horaAlmoco">Hora almoço</label>
                <input type="time" name="horaAlmoco" id="horaAlmoco" required onChange={(e) => setHoraAlmoco(e.target.value)}/>
                <label htmlFor="cargaHoraria">Carga horaria</label>
                <input type="time" name="cargaHoraria" id="cargaHoraria" required onChange={(e) => setCargaHoraria(e.target.value)}/>
                <button>Enviar</button>
            </form>
            {horasTotal > 0 && <Results horasTotal={horasTotal} minutosTotal={minutosTotal} horaExtraMaxima={horaExtraMaxima} minutosHoraExtraMaxima={minutosHoraExtraMaxima}/>}
        </>
    )
}