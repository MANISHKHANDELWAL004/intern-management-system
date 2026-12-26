
// import React, { useState, useEffect, useRef } from "react";
// import "./Task.css";
// import axios from "../api";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";
// import useConfirmation from "../hooks/useConfirmation";

// function Task() {
//   const [task, setTask] = useState({
//     title: "",
//     description: "",
//     status: "Pending",
//     internName: "",
//   });

//   const [interns, setInterns] = useState([]);
//   const [tasks, setTasks] = useState([]);
//   const [editId, setEditId] = useState(null);
//   const [modalOpen, setModalOpen] = useState(false);
//   const [isEditMode, setIsEditMode] = useState(false);

//   const [taskPage, setTaskPage] = useState(0);
//   const [taskTotalPages, setTaskTotalPages] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);

//   const overlayRef = useRef(null);
//   const { confirmation, confirm, closeConfirmation } = useConfirmation();

//   const handleChange = (e) =>
//     setTask({ ...task, [e.target.name]: e.target.value });

//   const resetForm = () => {
//     setTask({ title: "", description: "", status: "Pending", internName: "" });
//     setEditId(null);
//     setIsEditMode(false);
//   };

//   const openAddModal = () => {
//     resetForm();
//     setModalOpen(true);
//   };

//   const openEditModal = (t) => {
//     confirm("Are you sure you want to update this task?", () => {
//       setTask({
//         title: t.title,
//         description: t.description,
//         status: t.status,
//         internName: t.internName || "",
//       });
//       setEditId(t.id);
//       setIsEditMode(true);
//       setModalOpen(true);
//       closeConfirmation();
//     }, "Edit Task");
//   };

//   const closeModal = () => {
//     setModalOpen(false);
//     resetForm();
//   };

//   const handleOverlayClick = (e) => {
//     if (e.target === overlayRef.current) closeModal();
//   };

//   useEffect(() => {
//     const onKey = (e) => { if (e.key === "Escape") closeModal(); };
//     if (modalOpen) document.addEventListener("keydown", onKey);
//     return () => document.removeEventListener("keydown", onKey);
//   }, [modalOpen]);

//   const fetchTasks = () => {
//     axios
//       .get(`/tasks?page=${taskPage}&size=${rowsPerPage}`)
//       .then((res) => {
//         setTasks(res.data.content);
//         setTaskTotalPages(res.data.totalPages);
//       })
//       .catch((err) => console.log(err));
//   };

//   useEffect(() => {
//     fetchTasks();
//     axios
//       .get("/profile/interns")
//       .then((res) => setInterns(res.data))
//       .catch((err) => console.log(err));
//   }, [taskPage, rowsPerPage]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     if (isEditMode) {
//       axios
//         .put(`/tasks/${editId}`, task)
//         .then((res) => {
//           setTasks((prev) =>
//             prev.map((t) => (t.id === editId ? { ...t, ...task } : t))
//           );
//           toast.success("Task Updated Successfully");
//           closeModal();
//         })
//         .catch(() => toast.error("Failed to update task!"));
//     } else {
//       axios
//         .post("/tasks", task)
//         .then((res) => {
//           fetchTasks();
//           toast.success("Task Added Successfully");
//           closeModal();
//         })
//         .catch(() => toast.error("Failed to add task!"));
//     }
//   };

//   const deleteTask = (id) => {
//     confirm("Are you sure you want to delete this task?", () => {
//       axios.delete(`/tasks/${id}`).then(() => {
//         setTasks((prev) => prev.filter((t) => t.id !== id));
//         toast.success("Task deleted!");
//         closeConfirmation();
//       });
//     }, "Delete Task");
//   };

//   const Modal = (
//     <div
//       className={`task-modal-overlay ${modalOpen ? "open" : ""}`}
//       ref={overlayRef}
//       onClick={handleOverlayClick}
//     >
//       <div className="task-modal-backdrop" />
//       <div className="task-modal-box" style={{ overflowY: "auto", maxHeight: "90vh" }}>
//         <div className="task-modal-header">
//           <h3>{isEditMode ? "Edit Task" : "Add New Task"}</h3>
//           <button className="task-modal-close" onClick={closeModal}>✕</button>
//         </div>

//         <form className="task-modal-form" onSubmit={handleSubmit}>
//           <input
//             name="title"
//             placeholder="Title"
//             value={task.title}
//             onChange={handleChange}
//             required
//           />
//           <input
//             name="description"
//             placeholder="Description"
//             value={task.description}
//             onChange={handleChange}
//           />
//           <select name="status" value={task.status} onChange={handleChange}>
//             <option>Pending</option>
//             <option>Completed</option>
//           </select>
//           <select name="internName" value={task.internName} onChange={handleChange}>
//             <option value="">-- Assign Intern --</option>
//             {interns.map((intern) => (
//               <option key={intern.id} value={intern.name}>
//                 {intern.name}
//               </option>
//             ))}
//           </select>
//           <button type="submit" className="task-modal-submit">
//             {isEditMode ? "✓ Update Task" : "+ Add Task"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <div className={`task-page ${modalOpen ? "page-blurred" : ""}`}>
//         <div className="task-topbar">
//           <h2>Task Manager</h2>
//           <button className="open-task-modal-btn" onClick={openAddModal}>
//             + Add Task
//           </button>
//         </div>

//         <div className="task-grid">
//           {tasks.length === 0 && (
//             <div className="task-empty">No tasks yet. Add one!</div>
//           )}
//           {tasks.map((t) => (
//             <div className="task-card" key={t.id}>
//               <h3>{t.title}</h3>
//               <p>{t.description}</p>
//               {t.internName && (
//                 <p className="task-card__intern">👤 {t.internName}</p>
//               )}
//               <span className={`task-status ${t.status === "Completed" ? "task-status--done" : "task-status--pending"}`}>
//                 {t.status}
//               </span>
//               <div className="task-card__actions">
//                 <button className="btn-edit" onClick={() => openEditModal(t)}>Edit</button>
//                 <button className="btn-delete" onClick={() => deleteTask(t.id)}>Delete</button>
//               </div>
//             </div>
//           ))}
//         </div>

//         <div className="task-bottom">
//           <div className="task-bottom-row">
//             <select
//               value={rowsPerPage}
//               onChange={(e) => {
//                 setRowsPerPage(Number(e.target.value));
//                 setTaskPage(0);
//               }}
//             >
//               <option value={5}>5 / page</option>
//               <option value={10}>10 / page</option>
//               <option value={20}>20 / page</option>
//             </select>
//             <p>
//               Showing {taskPage * rowsPerPage + 1} –{" "}
//               {taskPage * rowsPerPage + tasks.length}
//             </p>
//           </div>

//           <div className="pagination">
//             <button disabled={taskPage === 0} onClick={() => setTaskPage(taskPage - 1)}>
//               Prev
//             </button>
//             {[...Array(taskTotalPages)].map((_, i) => (
//               <button
//                 key={i}
//                 className={taskPage === i ? "active" : ""}
//                 onClick={() => setTaskPage(i)}
//               >
//                 {i + 1}
//               </button>
//             ))}
//             <button
//               disabled={taskPage === taskTotalPages - 1}
//               onClick={() => setTaskPage(taskPage + 1)}
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       </div>

//       {Modal}
      
    
//       {confirmation.isOpen && (
//         <div className="task-confirm-overlay" onClick={closeConfirmation}>
//           <div className="task-confirm-box" onClick={(e) => e.stopPropagation()}>
//             <h3>{confirmation.title}</h3>
//             <p>{confirmation.message}</p>
//             <div className="task-confirm-buttons">
//               <button className="task-confirm-no" onClick={closeConfirmation}>No</button>
//               <button className="task-confirm-yes" onClick={confirmation.onConfirm}>Yes</button>
//             </div>
//           </div>
//         </div>
//       )}
      
//       <ToastContainer />
//     </>
//   );
// }

// export default Task;














import React, { useState, useEffect, useRef } from "react";
import "./Task.css";
import axios from "../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useConfirmation from "../hooks/useConfirmation";

function Task() {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "PENDING",
    internName: "",
  });

  const [interns, setInterns] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [editId, setEditId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [errors, setErrors] = useState({});

  const [taskPage, setTaskPage] = useState(0);
  const [taskTotalPages, setTaskTotalPages] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const overlayRef = useRef(null);
  const { confirmation, confirm, closeConfirmation } = useConfirmation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prev) => ({ ...prev, [name]: value }));
    // Real-time error clear
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const resetForm = () => {
    setTask({ title: "", description: "", status: "PENDING", internName: "" });
    setErrors({});
    setEditId(null);
    setIsEditMode(false);
  };

  const openAddModal = () => {
    resetForm();
    setModalOpen(true);
  };

  const openEditModal = (t) => {
    confirm("Are you sure you want to update this task?", () => {
      setTask({
        title: t.title,
        description: t.description,
        status: t.status,
        internName: t.internName || "",
      });
      setEditId(t.id);
      setIsEditMode(true);
      setModalOpen(true);
      closeConfirmation();
    }, "Edit Task");
  };

  const closeModal = () => {
    setModalOpen(false);
    resetForm();
  };

  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) closeModal();
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") closeModal(); };
    if (modalOpen) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [modalOpen]);

  const fetchTasks = () => {
    axios
      .get(`/tasks?page=${taskPage}&size=${rowsPerPage}`)
      .then((res) => {
        setTasks(res.data.content);
        setTaskTotalPages(res.data.totalPages);
      })
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTasks();
    axios
      .get("/profile/interns")
      .then((res) => setInterns(res.data))
      .catch((err) => console.log(err));
  }, [taskPage, rowsPerPage]);

  // ─── Custom Validation ────────────────────────────────────────────────────
  const validate = () => {
    const newErrors = {};

    if (!task.title.trim()) {
      newErrors.title = "Title is required";
    }

    if (!task.description.trim()) {
      newErrors.description = "Description is required";
    }

    if (!task.internName) {
      newErrors.internName = "Please assign an intern";
    }

    return newErrors;
  };
  // ─────────────────────────────────────────────────────────────────────────

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (isEditMode) {
      axios
        .put(`/tasks/${editId}`, task)
        .then(() => {
          setTasks((prev) =>
            prev.map((t) => (t.id === editId ? { ...t, ...task } : t))
          );
          toast.success("Task Updated Successfully");
          closeModal();
        })
        .catch(() => toast.error("Failed to update task!"));
    } else {
      axios
        .post("/tasks", task)
        .then(() => {
          fetchTasks();
          toast.success("Task Added Successfully");
          closeModal();
        })
        .catch(() => toast.error("Failed to add task!"));
    }
  };

  const deleteTask = (id) => {
    confirm("Are you sure you want to delete this task?", () => {
      axios.delete(`/tasks/${id}`).then(() => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        toast.success("Task deleted!");
        closeConfirmation();
      });
    }, "Delete Task");
  };

  const Modal = (
    <div
      className={`task-modal-overlay ${modalOpen ? "open" : ""}`}
      ref={overlayRef}
      onClick={handleOverlayClick}
    >
      <div className="task-modal-backdrop" />
      <div className="task-modal-box" style={{ overflowY: "auto", maxHeight: "90vh" }}>
        <div className="task-modal-header">
          <h3>{isEditMode ? "Edit Task" : "Add New Task"}</h3>
          <button className="task-modal-close" onClick={closeModal}>✕</button>
        </div>

        <form className="task-modal-form" onSubmit={handleSubmit} noValidate>

   
          <div className="form-field">
            <input
              name="title"
              placeholder="Title"
              value={task.title}
              onChange={handleChange}
              className={errors.title ? "input-error" : ""}
            />
            {errors.title && <span className="field-error">{errors.title}</span>}
          </div>

  
          <div className="form-field">
            <input
              name="description"
              placeholder="Description"
              value={task.description}
              onChange={handleChange}
              className={errors.description ? "input-error" : ""}
            />
            {errors.description && <span className="field-error">{errors.description}</span>}
          </div>

   
          <div className="form-field">
            <select name="status" value={task.status} onChange={handleChange}>
              {/* <option>Pending</option>
              <option>Completed</option> */}

               <option value="PENDING">Pending</option>       {/* ← value add karo */}
  <option value="COMPLETED">Completed</option> 
            </select>
          </div>

       
          <div className="form-field">
            <select
              name="internName"
              value={task.internName}
              onChange={handleChange}
              className={errors.internName ? "input-error" : ""}
            >
              <option value="">-- Assign Intern --</option>
              {interns.map((intern) => (
                <option key={intern.id} value={intern.name}>
                  {intern.name}
                </option>
              ))}
            </select>
            {errors.internName && <span className="field-error">{errors.internName}</span>}
          </div>

          <button type="submit" className="task-modal-submit">
            {isEditMode ? "✓ Update Task" : "+ Add Task"}
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <>
      <div className={`task-page ${modalOpen ? "page-blurred" : ""}`}>
        <div className="task-topbar">
          <h2>Task Manager</h2>
          <button className="open-task-modal-btn" onClick={openAddModal}>
            + Add Task
          </button>
        </div>

        <div className="task-grid">
          {tasks.length === 0 && (
            <div className="task-empty">No tasks yet. Add one!</div>
          )}
          {tasks.map((t) => (
            <div className="task-card" key={t.id}>
              <h3>{t.title}</h3>
              <p>{t.description}</p>
              {t.internName && (
                <p className="task-card__intern">👤 {t.internName}</p>
              )}
              {/* <span className={`task-status ${t.status === "Completed" ? "task-status--done" : "task-status--pending"}`}>
                {t.status}
              </span> */}



<span className={`task-status ${t.status === "COMPLETED" ? "task-status--done" : "task-status--pending"}`}>
  {t.status === "COMPLETED" ? "COMPLETED" : "PENDING"}  {/* ← readable text */}
</span>
              <div className="task-card__actions">
                <button className="btn-edit" onClick={() => openEditModal(t)}>Edit</button>
                <button className="btn-delete" onClick={() => deleteTask(t.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>

        <div className="task-bottom">
          <div className="task-bottom-row">
            <select
              value={rowsPerPage}
              onChange={(e) => {
                setRowsPerPage(Number(e.target.value));
                setTaskPage(0);
              }}
            >
              <option value={5}>5 / page</option>
              <option value={10}>10 / page</option>
              <option value={20}>20 / page</option>
            </select>
            <p>
              Showing {taskPage * rowsPerPage + 1} –{" "}
              {taskPage * rowsPerPage + tasks.length}
            </p>
          </div>

          <div className="pagination">
            <button disabled={taskPage === 0} onClick={() => setTaskPage(taskPage - 1)}>
              Prev
            </button>
            {[...Array(taskTotalPages)].map((_, i) => (
              <button
                key={i}
                className={taskPage === i ? "active" : ""}
                onClick={() => setTaskPage(i)}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={taskPage === taskTotalPages - 1}
              onClick={() => setTaskPage(taskPage + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {Modal}

      {confirmation.isOpen && (
        <div className="task-confirm-overlay" onClick={closeConfirmation}>
          <div className="task-confirm-box" onClick={(e) => e.stopPropagation()}>
            <h3>{confirmation.title}</h3>
            <p>{confirmation.message}</p>
            <div className="task-confirm-buttons">
              <button className="task-confirm-no" onClick={closeConfirmation}>No</button>
              <button className="task-confirm-yes" onClick={confirmation.onConfirm}>Yes</button>
            </div>
          </div>
        </div>
      )}

      <ToastContainer />
    </>
  );
}

export default Task;