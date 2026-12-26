
// import React, { useState, useEffect } from "react";
// import './dashboard.css';
// import axios from "../api";
// import Pagination from "../components/common/Pagination/Pagination";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
// } from "recharts";

// function Dashboard() {
//   const [dashboardData, setDashboardData] = useState({
//     allTasks: [],
//     interns: [],
//     selectedUser: null,
//     username: "",
//     search: "",
//     currentPage: 1,
//     rowsPerPage: 5
//   });


//   const fetchAllTasks = () => {
//     axios
//       .get(`/tasks?page=0&size=1000`)
//       .then((res) => {
//         setDashboardData(prev => ({ ...prev, allTasks: res.data.content }));
//       })
//       .catch((err) => console.log(err));
//   };


//   const fetchInterns = async () => {
//     try {
//       const res = await axios.get("/profile/interns");
//       setDashboardData(prev => ({ ...prev, interns: res.data }));
//     } catch (err) {
//       console.error("Failed to fetch interns:", err);
//     }
//   };

//   useEffect(() => {
//     const user = localStorage.getItem("username") || "Intern";
//     setDashboardData(prev => ({ ...prev, username: user }));
//     fetchAllTasks();
//     fetchInterns();
//   }, []);


//   const filteredInterns = dashboardData.interns.filter(intern =>
//     intern.name.toLowerCase().includes(dashboardData.search.toLowerCase())
//   );

//   const paginatedInterns = filteredInterns.slice(
//     (dashboardData.currentPage - 1) * dashboardData.rowsPerPage,
//     dashboardData.currentPage * dashboardData.rowsPerPage
//   );

//   const totalPages = Math.ceil(filteredInterns.length / dashboardData.rowsPerPage);

 
//   const totalTasks = dashboardData.allTasks.length;
//   const completedTasks = dashboardData.allTasks.filter(t => t.status === "Completed").length;
//   const pendingTasks = dashboardData.allTasks.filter(t => t.status === "Pending").length;
//   const completionPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;


//   const groupedTasks = dashboardData.allTasks.reduce((acc, task) => {
//     const key = task.internName || "Unassigned";
//     if (!acc[key]) acc[key] = { completed: 0, pending: 0 };
//     if (task.status === "Completed") acc[key].completed++;
//     else acc[key].pending++;
//     return acc;
//   }, {});

//   const chartData = Object.entries(groupedTasks).map(([name, val]) => ({
//     name: name.split(" ")[0],
//     fullName: name,
//     Completed: val.completed,
//     Pending: val.pending,
//   }));

//   const getInitials = (name) =>
//     name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

//   const CustomTooltip = ({ active, payload, label }) => {
//     if (active && payload && payload.length) {
//       const full = chartData.find(d => d.name === label)?.fullName || label;
//       return (
//         <div className="chart-tooltip">
//           <p><strong>{full}</strong></p>
//           {payload.map(p => (
//             <p key={p.name} style={{ color: p.color }}>
//               {p.name}: <b>{p.value}</b>
//             </p>
//           ))}
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="dashboard">
   
//       {dashboardData.selectedUser && (
//         <div className="db-modal-overlay" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>
//           <div className="db-modal" onClick={(e) => e.stopPropagation()}>
//             <div className="db-modal__header">
//               {dashboardData.selectedUser.image ? (
//                 <img src={dashboardData.selectedUser.image} alt={dashboardData.selectedUser.name} />
//               ) : (
//                 <div className="db-modal__avatar">{getInitials(dashboardData.selectedUser.name)}</div>
//               )}
//               <h2>{dashboardData.selectedUser.name}</h2>
//             </div>
//             <div className="db-modal__body">
//               <p><b>Phone:</b> {dashboardData.selectedUser.phone}</p>
//               <p><b>Gender:</b> {dashboardData.selectedUser.gender}</p>
//               <p><b>DOB:</b> {dashboardData.selectedUser.dob}</p>
//               <p><b>Skills:</b> {dashboardData.selectedUser.skills}</p>
//             </div>
//             <button onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>Close</button>
//           </div>
//         </div>
//       )}

//       <div className="dashboard__main">
//         <div className="topbar">
//           <div>
//             <h2>Dashboard</h2>
//             <p>Welcome, {dashboardData.username} 🎉</p>
//           </div>
//         </div>

    
//         <div className="stat-cards">
//           <div className="stat-card stat-card--pink">
//             <div className="stat-card__label">Total Tasks</div>
//             <div className="stat-card__num">{totalTasks}</div>
//           </div>
//           <div className="stat-card stat-card--green">
//             <div className="stat-card__label">Completed</div>
//             <div className="stat-card__num">{completedTasks}</div>
//             <div className="stat-card__sub">{completionPct}% done</div>
//           </div>
//           <div className="stat-card stat-card--amber">
//             <div className="stat-card__label">Pending</div>
//             <div className="stat-card__num">{pendingTasks}</div>
//           </div>
//         </div>

  
//         <div className="chart-card">
//           <h3>Intern-wise Task Completion</h3>
//           <ResponsiveContainer width="100%" height={280}>
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" />
//               <XAxis dataKey="name" />
//               <YAxis />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend />
//               <Bar dataKey="Completed" fill="#7c3af5" />
//               <Bar dataKey="Pending" fill="#f9a8d4" />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Interns Section */}
//         <div className="intern-section">
//           <div className="intern-section__header">
//             <h3>Interns</h3>
//             <input
//               type="text"
//               placeholder="Search interns..."
//               value={dashboardData.search}
//               onChange={(e) => setDashboardData(prev => ({ 
//                 ...prev, 
//                 search: e.target.value,
//                 currentPage: 1 
//               }))}
//               className="intern-search"
//             />
//           </div>

    
//           <div className="interns-list">
//             {paginatedInterns.map(intern => (
//               <div key={intern.id} className="intern-card" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: intern }))}>
//                 <h4>{intern.name}</h4>
//                 <p>{intern.phone}</p>
//                 <p>{intern.skills}</p>
//               </div>
//             ))}
//           </div>

     
//           {filteredInterns.length > 0 && (
//             <Pagination
//               currentPage={dashboardData.currentPage}
//               totalPages={totalPages}
//               onPageChange={(page) => setDashboardData(prev => ({ ...prev, currentPage: page }))}
//               rowsPerPage={dashboardData.rowsPerPage}
//               onRowsPerPageChange={(size) => setDashboardData(prev => ({ 
//                 ...prev, 
//                 rowsPerPage: size,
//                 currentPage: 1 
//               }))}
//               totalItems={filteredInterns.length}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;





// import React, { useState, useEffect } from "react";
// import './dashboard.css';
// import axios from "../api";
// import Pagination from "../components/common/Pagination/Pagination";
// import {
//   BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
// } from "recharts";

// function Dashboard() {
//   const [dashboardData, setDashboardData] = useState({
//     allTasks: [],
//     interns: [],
//     selectedUser: null,
//     username: "",
//     search: "",
//     currentPage: 1,
//     rowsPerPage: 5
//   });

//   const fetchAllTasks = () => {
//     axios
//       .get(`/tasks?page=0&size=1000`)
//       .then((res) => {
//         setDashboardData(prev => ({ ...prev, allTasks: res.data.content }));
//       })
//       .catch((err) => console.log(err));
//   };

//   const fetchInterns = async () => {
//     try {
//       const res = await axios.get("/profile/interns");
//       setDashboardData(prev => ({ ...prev, interns: res.data }));
//     } catch (err) {
//       console.error("Failed to fetch interns:", err);
//     }
//   };

//   useEffect(() => {
//     const user = localStorage.getItem("username") || "Intern";
//     setDashboardData(prev => ({ ...prev, username: user }));
//     fetchAllTasks();
//     fetchInterns();
//   }, []);

//   const filteredInterns = dashboardData.interns.filter(intern =>
//     intern.name.toLowerCase().includes(dashboardData.search.toLowerCase())
//   );

//   const paginatedInterns = filteredInterns.slice(
//     (dashboardData.currentPage - 1) * dashboardData.rowsPerPage,
//     dashboardData.currentPage * dashboardData.rowsPerPage
//   );

//   const totalPages = Math.ceil(filteredInterns.length / dashboardData.rowsPerPage);

//   const totalTasks = dashboardData.allTasks.length;
//   const completedTasks = dashboardData.allTasks.filter(t => t.status === "Completed").length;
//   const pendingTasks = dashboardData.allTasks.filter(t => t.status === "Pending").length;
//   const completionPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

//   const groupedTasks = dashboardData.allTasks.reduce((acc, task) => {
//     const key = task.internName || "Unassigned";
//     if (!acc[key]) acc[key] = { completed: 0, pending: 0 };
//     if (task.status === "Completed") acc[key].completed++;
//     else acc[key].pending++;
//     return acc;
//   }, {});

//   const chartData = Object.entries(groupedTasks).map(([name, val]) => ({
//     name: name.split(" ")[0],
//     fullName: name,
//     Completed: val.completed,
//     Pending: val.pending,
//   }));

//   const getInitials = (name) =>
//     name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

//   const CustomTooltip = ({ active, payload, label }) => {
//     if (active && payload && payload.length) {
//       const full = chartData.find(d => d.name === label)?.fullName || label;
//       return (
//         <div className="chart-tooltip">
//           <p><strong>{full}</strong></p>
//           {payload.map(p => (
//             <p key={p.name} style={{ color: p.color }}>
//               {p.name}: <b>{p.value}</b>
//             </p>
//           ))}
//         </div>
//       );
//     }
//     return null;
//   };

//   return (
//     <div className="dashboard">

//       {/* User Detail Modal */}
//       {dashboardData.selectedUser && (
//         <div className="db-modal-overlay" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>
//           <div className="db-modal" onClick={(e) => e.stopPropagation()}>
//             <div className="db-modal__header">
//               {dashboardData.selectedUser.image ? (
//                 <img src={dashboardData.selectedUser.image} alt={dashboardData.selectedUser.name} className="db-modal__img" />
//               ) : (
//                 <div className="db-modal__avatar">{getInitials(dashboardData.selectedUser.name)}</div>
//               )}
//               <div>
//                 <h2 className="db-modal__name">{dashboardData.selectedUser.name}</h2>
//                 <span className="db-modal__badge">Intern</span>
//               </div>
//             </div>
//             <div className="db-modal__body">
//               <div className="db-modal__row"><span>Phone</span><b>{dashboardData.selectedUser.phone || "—"}</b></div>
//               <div className="db-modal__row"><span>Gender</span><b>{dashboardData.selectedUser.gender || "—"}</b></div>
//               <div className="db-modal__row"><span>DOB</span><b>{dashboardData.selectedUser.dob || "—"}</b></div>
//               <div className="db-modal__row"><span>Skills</span><b>{dashboardData.selectedUser.skills || "—"}</b></div>
//             </div>
//             <button className="db-modal__close-btn" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>Close</button>
//           </div>
//         </div>
//       )}

//       <div className="dashboard__main">

//         {/* Topbar */}
//         <div className="topbar">
//           <div>
//             <h2>Dashboard</h2>
//             <p>Welcome, {dashboardData.username} 🎉</p>
//           </div>
//         </div>

//         {/* Stat Cards */}
//         <div className="stat-cards">
//           <div className="stat-card stat-card--pink">
//             <div className="stat-card__icon">📋</div>
//             <div>
//               <div className="stat-card__label">Total Tasks</div>
//               <div className="stat-card__num">{totalTasks}</div>
//             </div>
//           </div>
//           <div className="stat-card stat-card--green">
//             <div className="stat-card__icon">✅</div>
//             <div>
//               <div className="stat-card__label">Completed</div>
//               <div className="stat-card__num">{completedTasks}</div>
//               <div className="stat-card__sub">{completionPct}% done</div>
//             </div>
//           </div>
//           <div className="stat-card stat-card--amber">
//             <div className="stat-card__icon">⏳</div>
//             <div>
//               <div className="stat-card__label">Pending</div>
//               <div className="stat-card__num">{pendingTasks}</div>
//             </div>
//           </div>
//           <div className="stat-card stat-card--purple">
//             <div className="stat-card__icon">👥</div>
//             <div>
//               <div className="stat-card__label">Total Interns</div>
//               <div className="stat-card__num">{dashboardData.interns.length}</div>
//             </div>
//           </div>
//         </div>

//         {/* Chart */}
//         <div className="chart-card">
//           <h3>Intern-wise Task Completion</h3>
//           <ResponsiveContainer width="100%" height={280}>
//             <BarChart data={chartData}>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f0eeff" />
//               <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend />
//               <Bar dataKey="Completed" fill="#7c3aed" radius={[4, 4, 0, 0]} />
//               <Bar dataKey="Pending" fill="#f9a8d4" radius={[4, 4, 0, 0]} />
//             </BarChart>
//           </ResponsiveContainer>
//         </div>

//         {/* Interns Table Section */}
//         <div className="intern-section">
//           <div className="intern-section__header">
//             <h3>Interns <span className="intern-count-badge">{filteredInterns.length}</span></h3>
//             <input
//               type="text"
//               placeholder="🔍  Search interns..."
//               value={dashboardData.search}
//               onChange={(e) => setDashboardData(prev => ({
//                 ...prev,
//                 search: e.target.value,
//                 currentPage: 1
//               }))}
//               className="intern-search"
//             />
//           </div>

//           {/* Table */}
//           <div className="intern-table-wrap">
//             <div className="intern-table-head">
//               <span>Name</span>
//               <span>Phone</span>
//               <span>Gender</span>
//               <span>DOB</span>
//               <span>Skills</span>
//             </div>

//             {paginatedInterns.length === 0 ? (
//               <div className="intern-empty">No interns found</div>
//             ) : (
//               paginatedInterns.map(intern => (
//                 <div
//                   key={intern.id}
//                   className="intern-table-row"
//                   onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: intern }))}
//                 >
//                   <span className="intern-name-cell">
//                     <div className="intern-avatar">
//                       {intern.image
//                         ? <img src={intern.image} alt={intern.name} />
//                         : getInitials(intern.name)
//                       }
//                     </div>
//                     {intern.name}
//                   </span>
//                   <span>{intern.phone || "—"}</span>
//                   <span>{intern.gender || "—"}</span>
//                   <span>{intern.dob || "—"}</span>
//                   <span>
//                     {intern.skills
//                       ? <span className="skill-pill">{intern.skills}</span>
//                       : "—"
//                     }
//                   </span>
//                 </div>
//               ))
//             )}
//           </div>

//           {/* Pagination */}
//           {filteredInterns.length > 0 && (
//             <Pagination
//               currentPage={dashboardData.currentPage}
//               totalPages={totalPages}
//               onPageChange={(page) => setDashboardData(prev => ({ ...prev, currentPage: page }))}
//               rowsPerPage={dashboardData.rowsPerPage}
//               onRowsPerPageChange={(size) => setDashboardData(prev => ({
//                 ...prev,
//                 rowsPerPage: size,
//                 currentPage: 1
//               }))}
//               totalItems={filteredInterns.length}
//             />
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default Dashboard;





import React, { useState, useEffect } from "react";
import './dashboard.css';
import axios from "../api";
import Pagination from "../components/common/Pagination/Pagination";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from "recharts";


const getImageUrl = (image) =>
  image?.startsWith('/uploads/') ? `http://localhost:8080${image}` : image;

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({
    allTasks: [],
    interns: [],
    selectedUser: null,
    username: "",
    search: "",
    currentPage: 1,
    rowsPerPage: 5
  });

  const fetchAllTasks = () => {
    axios
      .get(`/tasks?page=0&size=1000`)
      .then((res) => {
        setDashboardData(prev => ({ ...prev, allTasks: res.data.content }));
      })
      .catch((err) => console.log(err));
  };

  const fetchInterns = async () => {
    try {
      const res = await axios.get("/profile/interns");
      setDashboardData(prev => ({ ...prev, interns: res.data }));
    } catch (err) {
      console.error("Failed to fetch interns:", err);
    }
  };

  // useEffect(() => {
  //   const user = localStorage.getItem("username") || "Intern";
  //   setDashboardData(prev => ({ ...prev, username: user }));
  //   fetchAllTasks();
  //   fetchInterns();
  // }, []);


//   useEffect(() => {
//   fetchAllTasks();
//   fetchInterns();

//   const interval = setInterval(() => {
//     fetchAllTasks();
//   }, 2000);

//   return () => clearInterval(interval);
// }, []);


useEffect(() => {
  fetchAllTasks();
  fetchInterns();

  // Username fetch karo
  axios.get("/profile/current")
    .then(res => {
      setDashboardData(prev => ({ ...prev, username: res.data.name || "" }));
    })
    .catch(err => console.error("Username fetch failed:", err));

  const interval = setInterval(() => {
    fetchAllTasks();
  }, 2000);

  return () => clearInterval(interval);
}, []);


  const filteredInterns = dashboardData.interns.filter(intern =>
    intern.name.toLowerCase().includes(dashboardData.search.toLowerCase())
  );

  const paginatedInterns = filteredInterns.slice(
    (dashboardData.currentPage - 1) * dashboardData.rowsPerPage,
    dashboardData.currentPage * dashboardData.rowsPerPage
  );

  const totalPages = Math.ceil(filteredInterns.length / dashboardData.rowsPerPage);

  const totalTasks = dashboardData.allTasks.length;
  // const completedTasks = dashboardData.allTasks.filter(t => t.status === "Completed").length;
  // const pendingTasks = dashboardData.allTasks.filter(t => t.status === "Pending").length;



// const completedTasks = dashboardData.allTasks.filter(t => t.status === "COMPLETED").length;
// const pendingTasks   = dashboardData.allTasks.filter(t => t.status === "PENDING").length;


const normalize = (s) => s?.toString().trim().toUpperCase();

const completedTasks = dashboardData.allTasks.filter(
  t => normalize(t.status) === "COMPLETED"
).length;

const pendingTasks = dashboardData.allTasks.filter(
  t => normalize(t.status) === "PENDING"
).length;
  const completionPct = totalTasks ? Math.round((completedTasks / totalTasks) * 100) : 0;

  const groupedTasks = dashboardData.allTasks.reduce((acc, task) => {
    const key = task.internName || "Unassigned";
    if (!acc[key]) acc[key] = { COMPLETED: 0, PENDING: 0 };
    // if (task.status === "COMPLETED") acc[key].COMPLETED++;
    // else acc[key].PENDING++;


    const status = normalize(task.status);

if (status === "COMPLETED") acc[key].COMPLETED++;
else if (status === "PENDING") acc[key].PENDING++;
    return acc;
  }, {});

  const chartData = Object.entries(groupedTasks).map(([name, val]) => ({
    name: name.split(" ")[0],
    fullName: name,
    COMPLETED: val.COMPLETED,
    PENDING: val.PENDING,
  }));

  const getInitials = (name) =>
    name ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) : "?";

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const full = chartData.find(d => d.name === label)?.fullName || label;
      return (
        <div className="chart-tooltip">
          <p><strong>{full}</strong></p>
          {payload.map(p => (
            <p key={p.name} style={{ color: p.color }}>
              {p.name}: <b>{p.value}</b>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="dashboard">

      {/* User Detail Modal */}
      {dashboardData.selectedUser && (
        <div className="db-modal-overlay" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>
          <div className="db-modal" onClick={(e) => e.stopPropagation()}>
            <div className="db-modal__header">
              {dashboardData.selectedUser.image ? (
                <img
                  src={getImageUrl(dashboardData.selectedUser.image)}  
                  alt={dashboardData.selectedUser.name}
                  className="db-modal__img"
                />
              ) : (
                <div className="db-modal__avatar">{getInitials(dashboardData.selectedUser.name)}</div>
              )}
              <div>
                <h2 className="db-modal__name">{dashboardData.selectedUser.name}</h2>
                <span className="db-modal__badge">Intern</span>
              </div>
            </div>
            <div className="db-modal__body">
              <div className="db-modal__row"><span>Phone</span><b>{dashboardData.selectedUser.phone || "—"}</b></div>
              <div className="db-modal__row"><span>Gender</span><b>{dashboardData.selectedUser.gender || "—"}</b></div>
              <div className="db-modal__row"><span>DOB</span><b>{dashboardData.selectedUser.dob || "—"}</b></div>
              <div className="db-modal__row"><span>Skills</span><b>{dashboardData.selectedUser.skills || "—"}</b></div>
            </div>
            <button className="db-modal__close-btn" onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: null }))}>Close</button>
          </div>
        </div>
      )}

      <div className="dashboard__main">

   
        <div className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome, {dashboardData.username} 🎉</p>
          </div>
        </div>

    
        <div className="stat-cards">
          <div className="stat-card stat-card--pink">
            <div className="stat-card__icon">📋</div>
            <div>
              <div className="stat-card__label">Total Tasks</div>
              <div className="stat-card__num">{totalTasks}</div>
            </div>
          </div>
          <div className="stat-card stat-card--green">
            <div className="stat-card__icon">✅</div>
            <div>
              <div className="stat-card__label">Completed</div>
              <div className="stat-card__num">{completedTasks}</div>
              <div className="stat-card__sub">{completionPct}% done</div>
            </div>
          </div>
          <div className="stat-card stat-card--amber">
            <div className="stat-card__icon">⏳</div>
            <div>
              <div className="stat-card__label">Pending</div>
              <div className="stat-card__num">{pendingTasks}</div>
            </div>
          </div>
          <div className="stat-card stat-card--purple">
            <div className="stat-card__icon">👥</div>
            <div>
              <div className="stat-card__label">Total Interns</div>
              <div className="stat-card__num">{dashboardData.interns.length}</div>
            </div>
          </div>
        </div>

     
        <div className="chart-card">
          <h3>Intern-wise Task Completion</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0eeff" />
              <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="COMPLETED" fill="#7c3aed" radius={[4, 4, 0, 0]} />
              <Bar dataKey="PENDING" fill="#f9a8d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

    
        <div className="intern-section">
          <div className="intern-section__header">
            <h3>Interns <span className="intern-count-badge">{filteredInterns.length}</span></h3>
            <input
              type="text"
              placeholder="🔍  Search interns..."
              value={dashboardData.search}
              onChange={(e) => setDashboardData(prev => ({ ...prev, search: e.target.value, currentPage: 1 }))}
              className="intern-search"
            />
          </div>

          <div className="intern-table-wrap">
            <div className="intern-table-head">
              <span>Name</span>
              <span>Phone</span>
              <span>Gender</span>
              <span>DOB</span>
              <span>Skills</span>
            </div>

            {paginatedInterns.length === 0 ? (
              <div className="intern-empty">No interns found</div>
            ) : (
              paginatedInterns.map(intern => (
                <div
                  key={intern.id}
                  className="intern-table-row"
                  onClick={() => setDashboardData(prev => ({ ...prev, selectedUser: intern }))}
                >
                  <span className="intern-name-cell">
                    <div className="intern-avatar">
                      {intern.image
                        ? <img src={getImageUrl(intern.image)} alt={intern.name} />  
                        : getInitials(intern.name)
                      }
                    </div>
                    {intern.name}
                  </span>
                  <span>{intern.phone || "—"}</span>
                  <span>{intern.gender || "—"}</span>
                  <span>{intern.dob || "—"}</span>
                  <span>
                    {intern.skills
                      ? <span className="skill-pill">{intern.skills}</span>
                      : "—"
                    }
                  </span>
                </div>
              ))
            )}
          </div>

          {filteredInterns.length > 0 && (
            <Pagination
              currentPage={dashboardData.currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setDashboardData(prev => ({ ...prev, currentPage: page }))}
              rowsPerPage={dashboardData.rowsPerPage}
              onRowsPerPageChange={(size) => setDashboardData(prev => ({ ...prev, rowsPerPage: size, currentPage: 1 }))}
              totalItems={filteredInterns.length}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;





