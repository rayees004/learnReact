import useCounter from "../Hooks/useCounter";

const LearnCustomHooks = () => {
    const {count, increment, decrement, reset}= useCounter(0)
  return (
    <>
      <h2>LearnCustomHooks</h2>
      <h2>Conunt : {count} </h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>

    </>
  );
};
export default LearnCustomHooks;
