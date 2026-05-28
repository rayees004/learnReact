const LearnMap = () => {
  let names = ["rayees", "ajsal", "afsal", "rahul", "hari", "manu"];
  return (
    <>
      <h1>Learn Map</h1>
      <ul>
        {names.map((name, index) => (
          <li key={index}>{name}</li>
        ))}
      </ul>
    </>
  );
};

export default LearnMap;
