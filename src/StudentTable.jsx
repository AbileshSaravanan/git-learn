function StudentTable() {

  const students = [
    { rollNo: 1, name: "Anitha", grade: "A" },
    { rollNo: 2, name: "Rahul", grade: "B" },
    { rollNo: 3, name: "Deepak", grade: "A+" }
  ];

  return (
    <div>
      <h2>Student Details</h2>

      <table border="3">
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Grade</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.rollNo}>
              <td>{student.rollNo}</td>
              <td>{student.name}</td>
              <td>{student.grade}</td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}

export default StudentTable;