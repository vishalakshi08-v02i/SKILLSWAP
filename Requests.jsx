
function Requests({
  outgoingRequests,
  incomingRequests,
  onCancel
}) {
  return (
    <>
      <div className="page-heading">
        <h1>Exchange Requests</h1>
        <p>
          Track the skill exchange requests you send and receive.
        </p>
      </div>

      <div className="request-columns">

        {/* Sent Requests */}

        <div>
          <h2>
            📤 Sent Requests ({outgoingRequests.length})
          </h2>

          {outgoingRequests.length === 0 ? (
            <p className="no-data">
              You haven't sent any requests yet.
            </p>
          ) : (
            outgoingRequests.map(request => (
              <div className="request-card" key={request.id}>

                <h3>{request.toName}</h3>

                <p>
                  You offer: {request.skillOffered}
                </p>

                <p>
                  You want to learn: {request.skillWanted}
                </p>

                <span className="pending">
                  {request.status}
                </span>

                <button
                  className="delete-btn"
                  onClick={() => onCancel(request.id)}
                >
                  Cancel
                </button>

              </div>
            ))
          )}
        </div>

        {/* Received Requests */}

        <div>
          <h2>
            📥 Received Requests ({incomingRequests.length})
          </h2>

          {incomingRequests.length === 0 ? (
            <p className="no-data">
              No incoming requests yet.
            </p>
          ) : (
            incomingRequests.map(request => (
              <div className="request-card" key={request.id}>

                <h3>{request.fromName}</h3>

                <p>
                  They offer: {request.skillOffered}
                </p>

                <p>
                  They want: {request.skillWanted}
                </p>

                <span className="pending">
                  {request.status}
                </span>

              </div>
            ))
          )}
        </div>

      </div>
    </>
  );
}

export default Requests;
