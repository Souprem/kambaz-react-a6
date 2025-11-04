"use client"
import { useParams, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { deleteAssignment } from "./reducer";
import { Button, ListGroup } from "react-bootstrap";
import { BsPlus } from "react-icons/bs";
import { FaTrash, FaPencil } from "react-icons/fa6";

export default function Assignments() {
  const { cid } = useParams();
  const router = useRouter();
  const { assignments } = useSelector((state: RootState) => state.assignmentsReducer);
  const { currentUser } = useSelector((state: RootState) => state.accountReducer);
  const dispatch = useDispatch();
  
  const isFaculty = currentUser?.role === "FACULTY";
  const courseAssignments = assignments.filter((a: any) => a.course === cid);

  const handleDelete = (assignmentId: string, assignmentTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${assignmentTitle}"?`)) {
      dispatch(deleteAssignment(assignmentId));
    }
  };

  return (
    <div id="wd-assignments">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Assignments</h3>
        {isFaculty && (
          <Button
            variant="danger"
            onClick={() => router.push(`/Courses/${cid}/Assignments/new`)}
          >
            <BsPlus className="fs-4" /> Assignment
          </Button>
        )}
      </div>
      
      <ListGroup>
        {courseAssignments.map((assignment: any) => (
          <ListGroup.Item key={assignment._id} className="d-flex justify-content-between align-items-center">
            <div className="flex-fill" onClick={() => router.push(`/Courses/${cid}/Assignments/${assignment._id}`)}>
              <h5>{assignment.title}</h5>
              <p className="mb-0 text-muted">{assignment.description}</p>
              <small className="text-muted">
                Due: {new Date(assignment.dueDate).toLocaleDateString()} | Points: {assignment.points}
              </small>
            </div>
            {isFaculty && (
              <div>
                <FaPencil
                  className="text-primary me-3"
                  onClick={() => router.push(`/Courses/${cid}/Assignments/${assignment._id}`)}
                  style={{cursor: "pointer"}}
                />
                <FaTrash
                  className="text-danger"
                  onClick={() => handleDelete(assignment._id, assignment.title)}
                  style={{cursor: "pointer"}}
                />
              </div>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}

