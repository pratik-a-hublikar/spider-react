import { useDispatch, useSelector } from 'react-redux'
import { incrementF, decrementF } from '../store/reducers/async'
import login from '../backend/login'

export default function Home(){
  const count = useSelector((state)=>state.counter.value)
  const dispatch = useDispatch()
  const onIncrement = () => {
    incrementF(dispatch);
  }
  const onDecrement = () => {
    login('user@example.com', 'password123').then(response => {
      console.log('Login response:', response);
    });
    decrementF(dispatch);
  }
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Home Page</h1>
      <p className="mb-4">Counter: {count}</p>
      <div className="flex gap-2">
        <button className="px-3 py-1 bg-green-500 text-white" onClick={onIncrement}>+</button>
        <button className="px-3 py-1 bg-red-500 text-white" onClick={onDecrement}>-</button>
      </div>
    </div>
  )
}