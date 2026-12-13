
export interface IResults {
    horasTotal: number;
    minutosTotal: number;
    horaExtraMaxima: number;
    minutosHoraExtraMaxima: number
}

export const Results = ({horasTotal, minutosTotal, horaExtraMaxima, minutosHoraExtraMaxima}  : IResults)  => {
    return(
        <>
            <div>
                <h3>Horario de saida normal: {horasTotal < 10 ? `0${horasTotal}` : horasTotal} : {minutosTotal < 10 ? `0${minutosTotal}` : minutosTotal}</h3>
                <h3>Horario de sair com 1h extra: {horaExtraMaxima}: {minutosHoraExtraMaxima}</h3>
            </div>
        </>
    )
}