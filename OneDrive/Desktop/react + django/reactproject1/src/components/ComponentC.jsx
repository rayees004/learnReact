import { useContext } from "react";
import { StockContext, UserContext } from "../App";

const ComponentC = () => {
  const stockData = useContext(StockContext);
  const userData = useContext(UserContext);
  return (
    <>
    {/* this method is complex and not resuable code but symplfy the useContext hook */}
      {/* <StockContext.Consumer>
      {({ stock, price }) => {
        return (
          <UserContext.Consumer>
            {({user}) => {
              return (
                <>
                  <h2>Component C</h2>
                  <h2>user : {user.name} </h2>
                  <h2>is login : {user.islogin}</h2>
                  <h2>Stock : {stock}</h2>
                  <h2>price : {price}</h2>
                </>
              );
            }}
          </UserContext.Consumer>
        );
      }}
    </StockContext.Consumer> */}
      <h1>Coponent c - Stock :{stockData.stock} </h1>
      <h2>user : {userData.user.name}</h2>
      <h2>is loged in : {userData.user.islogin}</h2>
    </>
  );
};

export default ComponentC;
