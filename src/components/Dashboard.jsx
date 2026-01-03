function Dashboard({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const productivity = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="row mb-4">
      <div className="col-md-4">
        <div className="card text-bg-primary">
          <div className="card-body">
            <h5>Total Tasks</h5>
            <h2>{total}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-bg-success">
          <div className="card-body">
            <h5>Completed Tasks</h5>
            <h2>{completed}</h2>
          </div>
        </div>
      </div>

      <div className="col-md-4">
        <div className="card text-bg-dark">
          <div className="card-body">
            <h5>Productivity</h5>
            <h2>{productivity}%</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
