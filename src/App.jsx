
import { useEffect, useMemo, useState } from "react";

const API_BASE_URL = "https://work-matrix-backend.onrender.com";
const PROJECT_API = `${API_BASE_URL}/api/projects`;
const TASK_API = `${API_BASE_URL}/api/tasks`;

const css = `
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root{
  color-scheme:dark;
  --bg:#070b20;--panel:#0d1533;--panel2:#111d43;--line:#23366d;
  --muted:#aab8df;--text:#f7f9ff;--cyan:#19d9ff;--blue:#318bff;
  --purple:#a34dff;--pink:#ed55d7;--green:#17dfa0;--orange:#ffad38;
}
*{box-sizing:border-box;margin:0;padding:0;font-family:Inter, sans-serif}
body{background:radial-gradient(ellipse at 75% 0%,#15245b 0%,transparent 42%),var(--bg);color:var(--text)}
button,input,textarea,select{font:inherit}button{cursor:pointer}
.app{display:flex;min-height:100vh;background:radial-gradient(ellipse at 90% 85%,#21105a55,transparent 35%),transparent}
.sidebar{width:255px;background:linear-gradient(180deg,#0b1230f5,#101044f5);border-right:1px solid #30458b;padding:25px 18px;display:flex;flex-direction:column;flex-shrink:0;position:relative;overflow:hidden}
.sidebar:after{content:"";position:absolute;width:260px;height:260px;border-radius:50%;background:#612aff33;filter:blur(65px);bottom:-150px;left:-110px;pointer-events:none}
.brand{display:flex;align-items:center;gap:12px;padding:3px 8px 32px;position:relative;z-index:1}
.brand-icon{width:48px;height:48px;border-radius:15px;background:linear-gradient(135deg,#08cfff,#673cff 75%);display:grid;place-items:center;font-size:25px;font-weight:800;box-shadow:0 0 25px #3e6dff88}
.brand h2{font-size:18px;letter-spacing:.3px}.brand h2:after{content:"";display:inline-block}
.brand small{display:block;color:#9eafe4;font-size:10px;letter-spacing:2px;margin-top:5px}
.side-profile{display:flex;align-items:center;gap:12px;padding:15px 12px;background:linear-gradient(120deg,#192b63,#21165a);border:1px solid #3a54a0;border-radius:16px;margin-bottom:30px;box-shadow:0 8px 25px #02061755;position:relative;z-index:1}
.avatar{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#16d8ff,#653bff 75%);display:grid;place-items:center;font-weight:800;font-size:18px;box-shadow:0 0 18px #5265ff77;flex-shrink:0}
.profile-name{font-size:12px;font-weight:700}.profile-role{font-size:10px;color:#aebbe0;margin-top:5px}
.nav-label{font-size:10px;color:#8395cb;letter-spacing:1.8px;padding:0 12px 13px}
.nav-btn{border:1px solid transparent;background:transparent;color:#b5c1e6;width:100%;display:flex;align-items:center;gap:13px;padding:14px;border-radius:12px;text-align:left;font-size:13px;margin-bottom:7px;transition:.2s}
.nav-btn span{font-size:19px;width:22px;text-align:center}
.nav-btn:hover,.nav-btn.active{background:linear-gradient(105deg,#6338f2,#244fe0);color:#fff;box-shadow:0 7px 22px #4d36df55;transform:translateX(2px)}
.nav-btn.active{border-color:#8c7aff}
.sidebar-bottom{margin-top:auto;background:linear-gradient(135deg,#24236d,#39166e);border:1px solid #6550c8;border-radius:16px;padding:18px;box-shadow:0 0 25px #562cff22;position:relative;z-index:1}
.sidebar-bottom h4{font-size:13px;margin-bottom:8px}.sidebar-bottom p{font-size:11px;color:#c0c8ed;line-height:1.65}
.main{flex:1;min-width:0;padding:25px 30px;max-width:1700px;margin:auto;width:100%}
.topbar{display:flex;align-items:center;justify-content:space-between;gap:15px;margin-bottom:27px}
.search-wrap{display:flex;align-items:center;gap:10px;background:#111b3d;border:1px solid #30477f;border-radius:14px;padding:0 15px;width:min(460px,60%);height:48px;box-shadow:inset 0 1px 8px #0004}
.search-icon{font-size:23px;color:#a9baff}.search-wrap input{background:transparent;border:0;outline:0;color:white;width:100%;font-size:12px}
.top-right{display:flex;align-items:center;gap:20px}.bell{position:relative;background:#15224b;color:#e6eaff;border:1px solid #3b4e8c;border-radius:13px;width:46px;height:46px;font-size:20px;box-shadow:0 0 16px #385bff22}
.bell-dot{position:absolute;right:5px;top:4px;background:#ff4f91;border-radius:50%;width:9px;height:9px;font-size:0;box-shadow:0 0 9px #ff4f91}
.profile{display:flex;align-items:center;gap:11px}
.welcome{display:flex;justify-content:space-between;align-items:center;gap:15px;background:linear-gradient(105deg,#08bde9 0%,#174ce8 40%,#4c20df 76%,#9d27ec 100%);border:1px solid #54c9ff;border-radius:21px;padding:30px 32px;margin-bottom:25px;overflow:hidden;position:relative;box-shadow:0 12px 32px #174ce944}
.welcome:before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(145deg,transparent 0 30px,#ffffff08 31px 32px);pointer-events:none}
.welcome-left{display:flex;align-items:center;gap:17px;position:relative;z-index:1}.wave{font-size:37px;filter:drop-shadow(0 3px 8px #001b6c66)}
.welcome h1{font-size:25px;margin-bottom:8px}.welcome p{font-size:13px;color:#e0f5ff}.quote{font-size:13px;color:#fff;text-align:right;line-height:1.8;font-weight:600;position:relative;z-index:1;border-left:1px solid #ffffff66;padding-left:25px}
.stats{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:17px;margin-bottom:24px}
.stat{background:linear-gradient(145deg,#102957,#11183b 70%);border:1px solid color-mix(in srgb,var(--accent) 65%,#25345f);border-radius:17px;padding:20px;display:flex;align-items:center;justify-content:space-between;gap:8px;min-width:0;position:relative;overflow:hidden;box-shadow:0 8px 22px #0003;transition:.22s}
.stat:after{content:"";position:absolute;width:150px;height:55px;border-radius:50%;background:var(--accent);opacity:.18;filter:blur(28px);right:-25px;bottom:-30px}
.stat:hover{transform:translateY(-4px);box-shadow:0 12px 28px color-mix(in srgb,var(--accent) 22%,transparent)}
.stat-top{display:flex;align-items:center;gap:14px;position:relative;z-index:1}
.stat-icon{width:48px;height:48px;border-radius:14px;background:color-mix(in srgb,var(--accent) 24%,#101b43);color:var(--accent);display:grid;place-items:center;font-size:23px;box-shadow:0 0 18px color-mix(in srgb,var(--accent) 30%,transparent)}
.stat-number{font-size:27px;font-weight:800}.stat-label{font-size:11px;color:#bdc9e8;margin-top:5px}.stat-change{font-size:10px;color:#71e4b8}
.content-grid,.bottom-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:18px;margin-bottom:20px}
.panel{background:linear-gradient(145deg,#101b3e,#0c1431);border:1px solid #2a4380;border-radius:18px;padding:21px;min-width:0;box-shadow:0 10px 28px #0003}
.panel-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:20px}
.panel-title{font-size:15px;font-weight:700}.mini-icon{color:#25d8ff;margin-right:10px;font-size:17px}
.text-link{background:transparent;border:0;color:#35dfff;font-size:11px;font-weight:700}.secondary{font-size:11px;color:#aebbe0}
.project-cards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
.project-card{background:linear-gradient(145deg,#172957,#111b40);border:1px solid #314c91;border-radius:16px;padding:17px;min-width:0;transition:.2s;box-shadow:0 6px 16px #0002}
.project-card:hover{transform:translateY(-3px);border-color:#687cff;box-shadow:0 10px 24px #433cff22}
.project-top{display:flex;justify-content:space-between;align-items:center;gap:8px}
.project-symbol{width:39px;height:39px;background:linear-gradient(135deg,#653aff,#bd45ff);color:white;border-radius:12px;display:grid;place-items:center;font-size:18px;box-shadow:0 0 18px #7545ff55}
.project-card h4{font-size:13px;margin:14px 0 7px;overflow-wrap:anywhere}.project-card p{font-size:10px;color:#afbddf;line-height:1.6;min-height:32px;overflow-wrap:anywhere}
.status{font-size:9px;padding:6px 10px;border-radius:20px;background:#075d9c;color:#bceeff;white-space:nowrap;border:1px solid #168de0}
.progress-head{display:flex;justify-content:space-between;color:#bdc9e8;font-size:10px;margin:14px 0 8px}
.progress{height:8px;background:#253766;border-radius:9px;overflow:hidden}.progress>div{height:100%;background:linear-gradient(90deg,#08c9ff,#784dff,#d34bff);border-radius:9px;box-shadow:0 0 12px #22caff88}
.card-actions{display:flex;gap:12px;margin-top:15px;align-items:center;flex-wrap:wrap}
.card-actions button{border:0;background:transparent;color:#45dfff;font-size:10px}.card-actions button:last-of-type{color:#ff7d9b}
.overview-body{display:flex;align-items:center;justify-content:center;gap:25px;padding:7px 0 15px}
.donut{width:145px;height:145px;border-radius:50%;background:conic-gradient(#16e2b0 0 var(--done),#299bff var(--done) var(--all),#a14cff var(--all) 100%);display:grid;place-items:center;position:relative;flex-shrink:0;filter:drop-shadow(0 0 12px #258aff33)}
.donut:before{content:"";position:absolute;width:105px;height:105px;background:#101a3b;border-radius:50%}
.donut-center{z-index:1;text-align:center;display:flex;flex-direction:column}.donut-center strong{font-size:27px}.donut-center span{font-size:10px;color:#b9c8e9}
.legend{display:grid;gap:16px}.legend-row{display:flex;align-items:center;gap:9px;font-size:10px;color:#c0cbea}.legend-row b{display:block;color:white;font-size:17px;margin-top:5px}.legend-dot{width:9px;height:9px;border-radius:50%;box-shadow:0 0 9px currentColor}
.week-chart{width:100%;height:82px;margin-top:8px;overflow:visible}.week-labels{display:flex;justify-content:space-between;color:#91a4d4;font-size:9px}
.task-list{display:grid;gap:11px}.task-line{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px;background:linear-gradient(110deg,#172957,#121d40);border:1px solid #2c4785;border-radius:13px;transition:.2s}
.task-line:hover{border-color:#526fff;transform:translateX(2px)}.task-info{min-width:0}.task-info strong{font-size:11px;display:block;overflow-wrap:anywhere}.task-info small{font-size:10px;color:#a7b6db;display:block;margin-top:6px}
.task-actions{display:flex;align-items:center;gap:10px;flex-shrink:0}.task-actions button{background:transparent;border:0;color:#40dfff;font-size:10px}.task-actions button:last-child{color:#ff7d9b}
.quick-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.quick{display:flex;align-items:center;gap:11px;padding:15px 12px;border-radius:13px;border:1px solid #344c8a;text-align:left;color:white;background:linear-gradient(130deg,#1a2c59,#172044);transition:.2s}
.quick:hover{transform:translateY(-3px);border-color:#7b70ff;box-shadow:0 8px 20px #4c43ff22}
.quick>span:first-child{font-size:25px}.quick strong{font-size:11px;display:block}.quick small{font-size:9px;color:#aebce0;display:block;margin-top:5px}
.q-purple>span:first-child{color:#c08aff}.q-blue>span:first-child{color:#53cfff}.q-green>span:first-child{color:#4be6b2}.q-orange>span:first-child{color:#ffb16d}
.page-head{display:flex;justify-content:space-between;align-items:center;margin:12px 0 22px;gap:15px}
.page-head h2{font-size:23px}.page-head p{font-size:11px;color:#aab8df;margin-top:6px}
.primary{border:0;background:linear-gradient(105deg,#08bfe9,#315dff 55%,#9848f4);color:white;padding:12px 17px;border-radius:11px;font-size:11px;font-weight:700;box-shadow:0 7px 20px #315dff44;transition:.2s}
.primary:hover{transform:translateY(-2px);box-shadow:0 10px 25px #315dff77}
.form{background:linear-gradient(145deg,#14244d,#101936);border:1px solid #3a5798;border-radius:17px;padding:22px;margin-bottom:20px;box-shadow:0 10px 25px #0003}
.form h3{font-size:15px;margin-bottom:16px}.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}
.form input,.form textarea,.form select{width:100%;background:#0a1430;color:white;border:1px solid #344b82;border-radius:10px;padding:12px;font-size:11px;outline:none}
.form input:focus,.form textarea:focus,.form select:focus{border-color:#35cfff;box-shadow:0 0 0 3px #1cbfff1c}
.form textarea{grid-column:1/-1;min-height:80px;resize:vertical}.form select option{background:#101936}
.form-actions{display:flex;gap:10px;margin-top:15px}.secondary-btn{background:#202e55;color:#e3eaff;border:1px solid #42558a;padding:11px 15px;border-radius:9px;font-size:11px}
.list-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}
.error{background:#4b1d32;color:#ffb4c6;padding:12px;border:1px solid #a63b69;border-radius:10px;margin-bottom:15px;font-size:12px}
.empty{color:#aab8df;font-size:11px;padding:24px;text-align:center}
@media(max-width:1100px){.sidebar{width:220px}.main{padding:22px 20px}.stats{grid-template-columns:repeat(2,1fr)}.content-grid,.bottom-grid{grid-template-columns:1fr}}
@media(max-width:760px){.sidebar{width:70px;padding:20px 8px}.brand{padding:4px 5px 25px}.brand h2,.brand small,.side-profile>div:not(.avatar),.nav-label,.sidebar-bottom{display:none}.side-profile{padding:8px;justify-content:center}.nav-btn{justify-content:center;padding:13px 5px;font-size:0}.nav-btn span{margin:0;font-size:20px}.main{padding:17px 12px}.welcome{padding:20px}.welcome h1{font-size:19px}.quote{display:none}.project-cards,.list-grid{grid-template-columns:1fr}}
@media(max-width:480px){.stats{gap:8px}.stat{padding:12px}.stat-icon{width:31px;height:31px}.stat-number{font-size:20px}.stat-label{font-size:9px}.profile-role{display:none}.topbar{gap:7px}.search-wrap{width:65%;height:42px}.project-cards{grid-template-columns:1fr}.overview-body{gap:15px;flex-wrap:wrap}.quick-grid{grid-template-columns:1fr}.page-head{align-items:flex-start;flex-direction:column}.form-grid{grid-template-columns:1fr}.form textarea{grid-column:auto}}
`;

function App() {
  const [page, setPage] = useState("Dashboard");
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [projectForm, setProjectForm] = useState(null);
  const [taskForm, setTaskForm] = useState(null);

  const loadData = async () => {
    try {
      setError("");
      const [pr, tr] = await Promise.all([
        fetch(PROJECT_API),
        fetch(TASK_API)
      ]);

      if (!pr.ok || !tr.ok) throw new Error("Could not load data. Check backend.");

      const projectData = await pr.json();
      const taskData = await tr.json();

      setProjects(Array.isArray(projectData) ? projectData : []);
      setTasks(Array.isArray(taskData) ? taskData : []);
    } catch (err) {
      setError(err.message || "Backend connection error. Start your server.");
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const completed = tasks.filter(t => t.status === "Completed").length;
  const working = tasks.filter(t => t.status === "In Progress").length;
  const pending = tasks.filter(t => t.status === "Pending").length;
  const pct = tasks.length ? Math.round(completed / tasks.length * 100) : 0;

  const filteredProjects = useMemo(() =>
    projects.filter(p =>
      (p.name || "").toLowerCase().includes(search.toLowerCase())
    ), [projects, search]);

  const filteredTasks = useMemo(() =>
    tasks.filter(t =>
      (t.title || "").toLowerCase().includes(search.toLowerCase())
    ), [tasks, search]);

  const go = (next) => {
    setPage(next);
    setSearch("");
    setProjectForm(null);
    setTaskForm(null);
  };

  const startProject = () => {
    setPage("My Projects");
    setProjectForm({ name: "", description: "", status: "Not Started", deadline: "" });
  };

  const startTask = () => {
    setPage("My Tasks");
    setTaskForm({ title: "", description: "", status: "Pending" });
  };

  const saveProject = async (e) => {
    e.preventDefault();
    alert("Save Project clicked!");
    try {
      const id = projectForm._id || projectForm.id;
      const response = await fetch(id ? `${PROJECT_API}/${id}` : PROJECT_API, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: projectForm.name,
          description: projectForm.description,
          status: projectForm.status,
          deadline: projectForm.deadline
        })
      });
      if (!response.ok) throw new Error("Project could not be saved.");
      setProjectForm(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const saveTask = async (e) => {
    e.preventDefault();
    try {
      const id = taskForm._id || taskForm.id;
      const response = await fetch(id ? `${TASK_API}/${id}` : TASK_API, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: taskForm.title,
          description: taskForm.description,
          status: taskForm.status
        })
      });
      if (!response.ok) throw new Error("Task could not be saved.");
      setTaskForm(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const deleteItem = async (type, item) => {
    const id = item._id || item.id;
    if (!id || !window.confirm("Are you sure you want to delete this?")) return;
    try {
      const url = type === "project" ? PROJECT_API : TASK_API;
      const response = await fetch(`${url}/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Could not delete item.");
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  };

  const projectCard = (project) => {
    const progress = project.status === "Completed" ? 100 :
      project.status === "In Progress" ? 50 : 0;
    return (
      <div className="project-card" key={project._id || project.id}>
        <div className="project-top">
          <div className="project-symbol">▣</div>
          <span className="status">{project.status || "Not Started"}</span>
        </div>
        <h4>{project.name}</h4>
        <p>{project.description || "No description added."}</p>
        <div className="progress-head">
          <span>Progress</span><span>{progress}%</span>
        </div>
        <div className="progress"><div style={{ width: `${progress}%` }} /></div>
        <div className="card-actions">
          <button onClick={() => { setPage("My Projects"); setProjectForm({ ...project }); }}>Edit</button>
          <button onClick={() => deleteItem("project", project)}>Delete</button>
          {project.deadline && <span className="secondary">Due: {String(project.deadline).slice(0, 10)}</span>}
        </div>
      </div>
    );
  };

  const taskLine = (task) => (
    <div className="task-line" key={task._id || task.id}>
      <div className="task-info">
        <strong>{task.title}</strong>
        <small>{task.description || "No description"} · {task.status}</small>
      </div>
      <div className="task-actions">
        <button onClick={() => { setPage("My Tasks"); setTaskForm({ ...task }); }}>Edit</button>
        <button onClick={() => deleteItem("task", task)}>Delete</button>
      </div>
    </div>
  );

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="brand">
            <div className="brand-icon">W</div>
            <div><h2>WORK MATRIX</h2><small>PROJECT SPACE</small></div>
          </div>

          <div className="side-profile">
            <div className="avatar">S</div>
            <div><div className="profile-name">Sameer Kumar</div><div className="profile-role">BCA Student</div></div>
          </div>

          <div className="nav-label">MENU</div>
          <button className={`nav-btn ${page === "Dashboard" ? "active" : ""}`} onClick={() => go("Dashboard")}><span>▦</span>Dashboard</button>
          <button className={`nav-btn ${page === "My Projects" ? "active" : ""}`} onClick={() => go("My Projects")}><span>▣</span>My Projects</button>
          <button className={`nav-btn ${page === "My Tasks" ? "active" : ""}`} onClick={() => go("My Tasks")}><span>✓</span>My Tasks</button>

          <div className="sidebar-bottom">
            <h4>✦ Stay Productive!</h4>
            <p>Plan your work, track your progress and achieve your goals with Work Matrix.</p>
          </div>
        </aside>

        <main className="main">
          <div className="topbar">
            <label className="search-wrap">
              <span className="search-icon">⌕</span>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search projects, tasks..." />
            </label>
            <div className="top-right">
              <button className="bell" title="Notifications" onClick={() => alert("You're all caught up!")}>♧<span className="bell-dot">2</span></button>
              <div className="profile">
                <div className="avatar">S</div>
                <div><div className="profile-name">Sameer Kumar</div><div className="profile-role">BCA Student</div></div>
              </div>
            </div>
          </div>

          {error && <div className="error">{error}</div>}

          {page === "Dashboard" && (
            <>
              <section className="welcome">
                <div className="welcome-left">
                  <div className="wave">👋</div>
                  <div><h1>Hello, Sameer Kumar!</h1><p>Welcome back to your Work Matrix workspace</p></div>
                </div>
                <div className="quote">🎯 "Stay Focused...<br />Achieve Your Goals!"</div>
              </section>

              <section className="stats">
                {[
                  ["▰", projects.length, "Total Projects", "#2784ff"],
                  ["✓", tasks.length, "Total Tasks", "#12d6a0"],
                  ["✓", completed, "Completed", "#913cff"],
                  ["◷", pending + working, "Pending", "#ff9c32"]
                ].map(([icon, num, label, color]) => (
                  <div className="stat" key={label} style={{ "--accent": color }}>
                    <div className="stat-top">
                      <div className="stat-icon">{icon}</div>
                      <div><div className="stat-number">{num}</div><div className="stat-label">{label}</div></div>
                    </div>
                  </div>
                ))}
              </section>

              <section className="content-grid">
                <div className="panel">
                  <div className="panel-head">
                    <h3 className="panel-title"><span className="mini-icon">▣</span>My Projects</h3>
                    <button className="text-link" onClick={() => go("My Projects")}>View All →</button>
                  </div>
                  <div className="project-cards">
                    {projects.length ? projects.slice(0, 3).map(projectCard) : <div className="empty">No projects yet. Create your first project.</div>}
                  </div>
                </div>

                <div className="panel task-overview">
                  <div className="panel-head">
                    <h3 className="panel-title"><span className="mini-icon">▥</span>Task Overview</h3>
                    <span className="secondary">All Tasks</span>
                  </div>
                  <div className="overview-body">
                    <div className="donut" style={{
                      "--done": `${tasks.length ? completed / tasks.length * 100 : 0}%`,
                      "--all": `${tasks.length ? (completed + pending + working) / tasks.length * 100 : 0}%`
                    }}>
                      <div className="donut-center"><strong>{tasks.length}</strong><span>Tasks</span></div>
                    </div>
                    <div className="legend">
                      <div className="legend-row"><span className="legend-dot" style={{ background: "#2879ff" }} /><div>Completed<b>{completed}</b></div></div>
                      <div className="legend-row"><span className="legend-dot" style={{ background: "#873cff" }} /><div>Pending / In Progress<b>{pending + working}</b></div></div>
                    </div>
                  </div>
                  <svg className="week-chart" viewBox="0 0 440 75" preserveAspectRatio="none" aria-label="Weekly activity illustration">
                    <defs><linearGradient id="lineGlow" x1="0" x2="1"><stop stopColor="#8536ff" /><stop offset="1" stopColor="#2585ff" /></linearGradient></defs>
                    <path d="M8 58 C55 48 65 18 115 35 S175 65 220 46 S285 17 330 30 S390 7 432 12" fill="none" stroke="url(#lineGlow)" strokeWidth="3" />
                    {[[8,58],[115,35],[220,46],[330,30],[432,12]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="4" fill="#fff" stroke="#8b52ff" strokeWidth="3" />)}
                  </svg>
                  <div className="week-labels"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div>
                </div>
              </section>

              <section className="bottom-grid">
                <div className="panel">
                  <div className="panel-head"><h3 className="panel-title"><span className="mini-icon">✓</span>My Tasks</h3><button className="text-link" onClick={() => go("My Tasks")}>View All →</button></div>
                  <div className="task-list">{tasks.length ? tasks.slice(0, 5).map(taskLine) : <div className="empty">No tasks yet. Add a task to get started.</div>}</div>
                </div>
                <div className="panel">
                  <div className="panel-head"><h3 className="panel-title"><span className="mini-icon">ϟ</span>Quick Actions</h3></div>
                  <div className="quick-grid">
                    <button className="quick q-purple" onClick={startProject}><span>⊕</span><span><strong>Create Project</strong><small>Start a new project</small></span></button>
                    <button className="quick q-blue" onClick={startTask}><span>⊕</span><span><strong>Create Task</strong><small>Add a new task</small></span></button>
                    <button className="quick q-green" onClick={() => go("My Projects")}><span>⚙</span><span><strong>View Projects</strong><small>Manage your projects</small></span></button>
                    <button className="quick q-orange" onClick={() => alert("Profile: Sameer Kumar • BCA Student")}><span>●</span><span><strong>View Profile</strong><small>Check your profile</small></span></button>
                  </div>
                </div>
              </section>
            </>
          )}

          {page === "My Projects" && (
            <>
              <div className="page-head">
                <div><h2>My Projects</h2><p>Create, track and manage your projects.</p></div>
                <button className="primary" onClick={startProject}>＋ Create Project</button>
              </div>

              {projectForm && (
                <form className="form" onSubmit={saveProject}>
                  <h3>{projectForm._id || projectForm.id ? "Edit Project" : "Create New Project"}</h3>
                  <div className="form-grid">
                    <input placeholder="Project name" required value={projectForm.name || ""} onChange={e => setProjectForm({ ...projectForm, name: e.target.value })} />
                    <input type="date" value={projectForm.deadline ? String(projectForm.deadline).slice(0, 10) : ""} onChange={e => setProjectForm({ ...projectForm, deadline: e.target.value })} />
                    <textarea placeholder="Project description" value={projectForm.description || ""} onChange={e => setProjectForm({ ...projectForm, description: e.target.value })} />
                    <select value={projectForm.status || "Not Started"} onChange={e => setProjectForm({ ...projectForm, status: e.target.value })}>
                      <option>Not Started</option><option>In Progress</option><option>Completed</option>
                    </select>
                  </div>
                  <div className="form-actions"><button className="primary" type="submit">Save Project</button><button className="secondary-btn" type="button" onClick={() => setProjectForm(null)}>Cancel</button></div>
                </form>
              )}

              <div className="list-grid">{filteredProjects.length ? filteredProjects.map(projectCard) : <div className="panel empty">No matching projects. Create a project to begin.</div>}</div>
            </>
          )}

          {page === "My Tasks" && (
            <>
              <div className="page-head">
                <div><h2>My Tasks</h2><p>Keep track of your work and update task status.</p></div>
                <button className="primary" onClick={startTask}>＋ Create Task</button>
              </div>

              {taskForm && (
                <form className="form" onSubmit={saveTask}>
                  <h3>{taskForm.id || taskForm._id ? "Edit Task" : "Create New Task"}</h3>
                  <div className="form-grid">
                    <input placeholder="Task title" required value={taskForm.title || ""} onChange={e => setTaskForm({ ...taskForm, title: e.target.value })} />
                    <select value={taskForm.status || "Pending"} onChange={e => setTaskForm({ ...taskForm, status: e.target.value })}>
                      <option>Pending</option><option>In Progress</option><option>Completed</option>
                    </select>
                    <textarea placeholder="Task description" value={taskForm.description || ""} onChange={e => setTaskForm({ ...taskForm, description: e.target.value })} />
                  </div>
                  <div className="form-actions"><button className="primary" type="submit">Save Task</button><button className="secondary-btn" type="button" onClick={() => setTaskForm(null)}>Cancel</button></div>
                </form>
              )}

              <div className="panel">
                <div className="task-list">{filteredTasks.length ? filteredTasks.map(taskLine) : <div className="empty">No matching tasks. Create a task to begin.</div>}</div>
              </div>
            </>
          )}
        </main>
      </div>
    </>
  );
}

export default App;
