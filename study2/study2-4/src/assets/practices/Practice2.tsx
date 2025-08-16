export const Practice2 = () => {
  const getcalcTotalFee = (num: number):number => {
    const total = num * 1.1;
    return total;
  };

  const onClickPractice = () => console.log(getcalcTotalFee(1000));
  return (
    <div>
      <p>練習問題：返却時の型指定</p>
      <button onClick={onClickPractice}>練習問題2を実行</button>
    </div>
  );
};
