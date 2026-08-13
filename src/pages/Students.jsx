import { Link, useSearchParams } from "react-router-dom";
import useFetch from "../hooks/useFetch";

export default function Students() {

  const [searchParams, setSearchParams] = useSearchParams();

  const searchName = searchParams.get("name") || "";

  const {
    data: students,
    loading,
    error
  } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  function handleSearch(event) {

    const value = event.target.value;

    setSearchParams({
      name: value
    });

  }

  const filteredStudents = students.filter((student) =>
    student.name
      .toLowerCase()
      .includes(searchName.toLowerCase())
  );

  return (
    <div className="students-page">

      <h1>Students</h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Search Student..."
          value={searchName}
          onChange={handleSearch}
        />

      </div>

      {loading && (
        <p className="loading">
          Loading students...
        </p>
      )}

      {error && (
        <p className="error">
          Unable to fetch student data.
        </p>
      )}

      {!loading && !error && (
        <div className="student-grid">

          {filteredStudents.length === 0 ? (

            <p className="no-results">
              No students found.
            </p>

          ) : (

            filteredStudents.map((student) => (

              <div
                className="student-card"
                key={student.id}
              >

                <h2>{student.name}</h2>

                <p>
                  <strong>Email:</strong>{" "}
                  {student.email}
                </p>

                <p>
                  <strong>Phone:</strong>{" "}
                  {student.phone}
                </p>

                <p>
                  <strong>City:</strong>{" "}
                  {student.address.city}
                </p>

                <p>
                  <strong>Company:</strong>{" "}
                  {student.company.name}
                </p>

                <Link
                  className="details-button"
                  to={`/students/${student.id}`}
                >
                  View Details
                </Link>

              </div>

            ))

          )}

        </div>
      )}

    </div>
  );
}

