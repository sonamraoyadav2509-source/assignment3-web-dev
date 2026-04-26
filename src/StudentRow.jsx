function StudentRow({ student, index, updateScore }) {
  return (
    <tr>
      <td>{student.name}</td>

      <td>{student.score}</td>

      <td className={student.score >= 40 ? "pass" : "fail"}>
        {student.score >= 40 ? "Pass" : "Fail"}
      </td>

      <td>
        <input
          className="small"
          type="number"
          defaultValue={student.score}
          onChange={(e) => updateScore(index, e.target.value)}
        />
      </td>
    </tr>
  );
}

export default StudentRow;