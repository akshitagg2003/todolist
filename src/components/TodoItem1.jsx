function TodoItem1() {
  let todoname = "Go To College";
  let tododate = "4/10/2023";
  return (
    <div class="container">
      <div class="row kg-row ">
        <div class="col-6">{todoname}</div>
        <div class="col-4">{tododate}</div>
        <div class="col-2">
          <button type="button" className="btn btn-danger kg-button">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
export default TodoItem1;
