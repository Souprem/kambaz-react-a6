"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { setAssignments } from "./reducer";
import { Button, ListGroup } from "react-bootstrap";
import { BsPlus } from "react-icons/bs";
import { FaTrash, FaPencil } from "react-icons/fa6";
import * as client from "../../client";

export default function Assignments() {
  const { cid } = useParams();
  const router = useRouter();
  const { assignments } = useSelector(
    (state: RootState) => state.assignmentsReducer
  );
  const { currentUser } = useSelector(
    (state: RootState) => state.accountReducer
  );
  const dispatch = useDispatch();

  const isFaculty = currentUser?.role === "FACULTY";

  const fetchAssignments = async () => {
    const assignments = await client.findAssignmentsForCourse(cid as string);
    dispatch(setAssignments(assignments));
  };

  const handleDelete = async (assignmentId: string, assignmentTitle: string) => {
    if (window.confirm(`Are you sure you want to delete "${assignmentTitle}"?`)) {
      await client.deleteAssignment(cid as string, assignmentId);
      dispatch(
        setAssignments(assignments.filter((a: any) => a._id !== assignmentId))
      );
    }
  };

  useEffect(() => {
    fetchAssignments();
  }, [cid]);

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
        {assignments.map((assignment: any) => (
          <ListGroup.Item
            key={assignment._id}
            className="d-flex justify-content-between align-items-center"
          >
            <div
              className="flex-fill"
              onClick={() =>
                router.push(`/Courses/${cid}/Assignments/${assignment._id}`)
              }
              style={{ cursor: "pointer" }}
            >
              <h5>{assignment.title}</h5>
              <p className="mb-0 text-muted">{assignment.description}</p>
              <small className="text-muted">
                Due: {new Date(assignment.dueDate).toLocaleDateString()} |
                Points: {assignment.points}
              </small>
            </div>
            {isFaculty && (
              <div>
                <FaPencil
                  className="text-primary me-3"
                  onClick={() =>
                    router.push(`/Courses/${cid}/Assignments/${assignment._id}`)
                  }
                  style={{ cursor: "pointer" }}
                />
                <FaTrash
                  className="text-danger"
                  onClick={() => handleDelete(assignment._id, assignment.title)}
                  style={{ cursor: "pointer" }}
                />
              </div>
            )}
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
