import { Link, useParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function StudentDetails() {

  const { id } = useParams();

  const {
    data: student,
    loading,
    error
  } = useFetch(
    `https://jsonplaceholder.typicode.com/users/${id}`
  );

  if (loading) {
    return (
      <div className="details-page">
        <p className="loading">
          Loading student details...
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="details-page">
        <p className="error">
          Unable to fetch student details.
        </p>
      </div>
    );
  }

  if (!student || !student.id) {
    return (
      <div className="details-page">
        <h2>Student not found</h2>

        <Link to="/students">
          Back to Students
        </Link>
      </div>
    );
  }

  return (
    <div className="details-page">

      <div className="details-card">

        <h1>{student.name}</h1>

        <p>
          <strong>ID:</strong> {student.id}
        </p>

        <p>
          <strong>Username:</strong>{" "}
          {student.username}
        </p>

        <p>
          <strong>Email:</strong>{" "}
          {student.email}
        </p>

        <p>
          <strong>Phone:</strong>{" "}
          {student.phone}
        </p>

        <p>
          <strong>Website:</strong>{" "}
          {student.website}
        </p>

        <h3>Address</h3>

        <p>
          <strong>Street:</strong>{" "}
          {student.address.street}
        </p>

        <p>
          <strong>Suite:</strong>{" "}
          {student.address.suite}
        </p>

        <p>
          <strong>City:</strong>{" "}
          {student.address.city}
        </p>

        <p>
          <strong>Zipcode:</strong>{" "}
          {student.address.zipcode}
        </p>

        <h3>Company</h3>

        <p>
          <strong>Name:</strong>{" "}
          {student.company.name}
        </p>

        <p>
          <strong>Catch Phrase:</strong>{" "}
          {student.company.catchPhrase}
        </p>

        <p>
          <strong>Business:</strong>{" "}
          {student.company.bs}
        </p>

        <Link
          className="back-button"
          to="/students"
        >
          Back to Students
        </Link>

      </div>

    </div>
  );
}

