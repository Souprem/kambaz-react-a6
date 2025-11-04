"use client"
import { useState } from "react";
import { useParams } from "next/navigation";
import { addModule, editModule, updateModule, deleteModule } from "./reducer";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { Button, ListGroup, FormControl, Modal } from "react-bootstrap";
import { BsGripVertical, BsPlus } from "react-icons/bs";
import { FaTrash, FaPencil } from "react-icons/fa6";
import { IoEllipsisVertical } from "react-icons/io5";

export default function Modules() {
  const { cid } = useParams();
  const [moduleName, setModuleName] = useState("");
  const [showModal, setShowModal] = useState(false);
  const { modules } = useSelector((state: RootState) => state.modulesReducer);
  const { currentUser } = useSelector((state: RootState) => state.accountReducer);
  const dispatch = useDispatch();
  
  const isFaculty = currentUser?.role === "FACULTY";

  return (
    <div className="wd-modules">
      {isFaculty && (
        <div className="mb-3">
          <Button variant="danger" onClick={() => setShowModal(true)}>
            <BsPlus className="fs-4" /> Module
          </Button>
        </div>
      )}
      
      <ListGroup id="wd-modules" className="rounded-0">
        {modules
          .filter((module: any) => module.course === cid)
          .map((module: any) => (
            <ListGroup.Item key={module._id} className="p-0 mb-4 border">
              <div className="wd-title p-3 ps-2 bg-secondary d-flex align-items-center">
                <BsGripVertical className="me-2 fs-3" />
                {!module.editing && <span>{module.name}</span>}
                {module.editing && (
                  <FormControl
                    className="w-50 d-inline-block"
                    onChange={(e) =>
                      dispatch(
                        updateModule({ ...module, name: e.target.value })
                      )
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        dispatch(updateModule({ ...module, editing: false }));
                      }
                    }}
                    defaultValue={module.name}
                  />
                )}
                {isFaculty && (
                  <div className="ms-auto">
                    <FaPencil
                      onClick={() => dispatch(editModule(module._id))}
                      className="text-primary me-3"
                      style={{cursor: "pointer"}}
                    />
                    <FaTrash
                      className="text-danger me-2"
                      onClick={() => dispatch(deleteModule(module._id))}
                      style={{cursor: "pointer"}}
                    />
                    <BsPlus className="fs-1" />
                    <IoEllipsisVertical className="fs-4" />
                  </div>
                )}
              </div>
              {module.lessons && module.lessons.length > 0 && (
                <ListGroup className="rounded-0">
                  {module.lessons.map((lesson: any) => (
                    <ListGroup.Item key={lesson._id}>
                      <BsGripVertical className="me-2" />
                      {lesson.name}
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              )}
            </ListGroup.Item>
          ))}
      </ListGroup>

      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Add Module</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <FormControl
            value={moduleName}
            onChange={(e) => setModuleName(e.target.value)}
            placeholder="Module Name"
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              dispatch(addModule({ name: moduleName, course: cid }));
              setModuleName("");
              setShowModal(false);
            }}
          >
            Add Module
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

