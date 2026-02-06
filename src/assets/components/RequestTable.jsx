export default function RequestTable({ data, onSelectRequest }) {
  const getStatusBadge = (status) => {
    let className = "status-badge";
    if (status === "Pending") className += " pending";
    else if (status === "Approved") className += " approved";
    else if (status === "Rejected") className += " rejected";
    return className;
  };

  return (
    <div className="table-wrapper">
      <table className="requests-table">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Student Name</th>
            <th>Department Dues</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((request) => (
            <tr
              key={request.id}
              className="table-row"
              onClick={() => onSelectRequest(request)}
            >
              <td>{request.id}</td>
              <td>{request.studentName}</td>
              <td>{request.dues}</td>
              <td>
                <span className={getStatusBadge(request.status)}>
                  {request.status}
                </span>
              </td>
              <td className="actions-cell">
                {request.actions.includes("view") && (
                  <button className="action-btn view-btn" title="View">👁</button>
                )}
                {request.actions.includes("approve") && (
                  <button className="action-btn approve-btn" title="Approve">✓</button>
                )}
                {request.actions.includes("reject") && (
                  <button className="action-btn reject-btn" title="Reject">✕</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
