import styled from 'styled-components';
import { NavLink } from 'react-router';

export const NavBar = styled.nav` 
    display: flex;
`

export const ListItem = styled.ul`
    display: flex;
    list-style: none;
    padding: ${({ theme }) => theme.spacing.md};
    gap: ${({ theme }) => theme.spacing.xl};
`

export const Item = styled.li`
    display: flex;
`

export const Navlink = styled(NavLink)`
    text-decoration: none;
    color: ${({ theme }) => theme.colors.textPrimary};
    border-radius: ${({ theme }) => theme.borderRadius.xl};
    border: 1px solid transparent; 
    background: ${({ theme }) => theme.colors.bgTertiary};
    padding: ${({ theme }) => theme.spacing.sm};
    transition: border-color 0.2s ease;

    &:hover{
        border: 1px solid ${({ theme }) => theme.colors.border};
        background: ${({ theme }) => theme.colors.primaryLight};
    }

    &.active{
        border: 1px solid ${({ theme }) => theme.colors.border};
        background: ${({ theme }) => theme.colors.primaryLight};
        font-weight: bold;
    }

`