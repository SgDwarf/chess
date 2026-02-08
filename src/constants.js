import { createPosition } from './helper'

export const Status = {
    'ongoing' : 'Игра продолжается',
    'promoting' : 'Превращение пешки',
    'white' : 'Белые победили',
    'black' : 'Черные победили',
    'stalemate' : 'Патовая ситуация',
    'insufficient' : 'Ничья, отсутствуют ходы',
}

export const initGameState = {
    position : [createPosition()],
    turn : 'w',
    candidateMoves : [],
    promotionSquare : null,
    status : Status.ongoing,
    castleDirection : {
        w : 'both',
        b : 'both'
    }, 
}