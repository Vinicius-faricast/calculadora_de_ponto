import * as S from "./styles";

export const NavBar = () => {
    return (
        <S.NavBar>
            <S.ListItem>
                <S.Item><S.Navlink to="/" end data-text="Calcular hora da saida">Calcular hora da saida</S.Navlink></S.Item>
                <S.Item><S.Navlink to="/hora_entrada" data-text="Calcular hora da entrada">Calcular hora da entrada</S.Navlink></S.Item>
            </S.ListItem>
        </S.NavBar>
    )
}