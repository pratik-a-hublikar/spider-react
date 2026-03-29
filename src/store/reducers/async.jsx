
import { increment, decrement } from './counterReducer'

export const incrementF = (dispatch) => {
   dispatch(increment());
};

export const decrementF = (dispatch) => {
    dispatch(decrement());
};