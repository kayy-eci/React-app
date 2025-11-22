function ListGroup() {
  let items = ["Jakarta", "Bandung", "Surabaya", "Yogyakarta", "Semarang"];
  items = [];

  return (
    <>
      <h1>List Group</h1>
      {items.length === 0 && <p>No items found</p>}
      <ul className="list-group">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

export default ListGroup;
