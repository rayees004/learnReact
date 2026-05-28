import '../assets/css/style.css'

const LearnInlineCss = () => {
  const style = {
    container: {
      position: "absolute",
      margin: "0px 0px 0px 100px",
      width: "500px",
      height: "500px",
      background:
        "linear-gradient(90deg,rgb(43, 255, 0) 11%, rgb(72, 0, 255) 48%, rgb(255, 0, 0) 77%)",
      // boxShadow:'5px 5px 100px 50px ',
      filter: "blur(150px)",
      borderRadius: "50% 20% 50% 20%",
    },
    h2text: {
      color: "yellow",
      // filter: 'blur(1px)',
      background: "-webkit-linear-gradient( #00ff00, #530fff, #de1212)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
  };
  return (
    <>
      <style>
        {`
       .reddiv{
            
            width: 100px;
            height: 100px;
            background-color :#00ff00;
       }
            .textred{
            color: 'red'
            }
            `}
      </style>
      <h1
        style={{
          fontSize: "50px",
          color: "red",
          margin: "20px 0px 0px 50px",
          textShadow: "2px 2px 2px white",
          textAlign: "center",
        }}
      >
        LearnInlineCss
      </h1>
      <div style={style.container}></div>
      <h2 style={style.h2text}>this is second text</h2>
      <hr />
      <h2 className="textred">internal css</h2>
      <div className="reddiv"></div>
      <hr />
      <div className='bluediv'></div>

      <p className='bluetext' id='b-txt'>this is blue texxt</p>
    </>
  );
};

export default LearnInlineCss;
