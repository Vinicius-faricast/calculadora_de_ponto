import { useEffect, useState } from "react"

export const Calculator = () => {
    const [horaEntrada, setHoraEntrada] = useState('0')
    const [horaAlmoco, setHoraAlmoco] = useState('0')
    const [cargaHoraria, setCargaHoraria] = useState('0')
    let horasTotal = 0;
    let horasformatadas = <></>;

    useEffect(() => {
        horasformatadas = <div><p>{horasTotal}</p></div>
    }, [horasTotal])

    const calcularHoras = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        horasTotal = 1;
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
            {horasformatadas }
        </>
    )
}