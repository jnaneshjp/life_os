import { useState, useEffect, useCallback } from "react";
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis
} from "recharts";

/* ─────────────────────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────────────────────── */
const ACCENT = {
  diet:     "#00D68F",
  money:    "#F6C90E",
  study:    "#4DA6FF",
  workout:  "#FF6B6B",
  calendar: "#B27FFF",
  danger:   "#FF4D4D",
  success:  "#00D68F",
};

const DK = {
  bg:      "#06080F",
  panel:   "#0C1120",
  card:    "#111827",
  border:  "#1C2A42",
  text:    "#EDF0F8",
  muted:   "#5E738A",
  subtle:  "#344055",
};
const LT = {
  bg:      "#F2F4F8",
  panel:   "#FFFFFF",
  card:    "#FFFFFF",
  border:  "#DDE3EE",
  text:    "#0D1426",
  muted:   "#7A8BA4",
  subtle:  "#E8EDF5",
};

/* ─────────────────────────────────────────────────────────────
   SAMPLE DATA
───────────────────────────────────────────────────────────── */
const INIT_MEALS = [
  { id:1, type:"breakfast", name:"Oats + Banana + PB",    cal:420, prot:18, fiber:6,  time:"08:00", done:true  },
  { id:2, type:"lunch",     name:"Chicken Rice Bowl",      cal:650, prot:45, fiber:4,  time:"13:00", done:true  },
  { id:3, type:"snack",     name:"Greek Yogurt + Almonds", cal:280, prot:20, fiber:2,  time:"16:30", done:false },
  { id:4, type:"dinner",    name:"Dal + Roti + Sabzi",     cal:580, prot:22, fiber:8,  time:"20:00", done:false },
];
const INIT_TXN = [
  { id:1, desc:"Monthly Salary",   amount:45000, type:"credit", cat:"Income",  date:"2026-04-01" },
  { id:2, desc:"Rent",             amount:12000, type:"debit",  cat:"Bills",   date:"2026-04-05" },
  { id:3, desc:"Freelance",        amount:8000,  type:"credit", cat:"Income",  date:"2026-04-15" },
  { id:4, desc:"Udemy Course",     amount:1299,  type:"debit",  cat:"Study",   date:"2026-04-20" },
  { id:5, desc:"Amazon Purchase",  amount:2500,  type:"debit",  cat:"Fashion", date:"2026-04-18" },
  { id:6, desc:"Metro Recharge",   amount:500,   type:"debit",  cat:"Travel",  date:"2026-04-23" },
  { id:7, desc:"Coffee + Friends", amount:450,   type:"debit",  cat:"Food",    date:"2026-04-22" },
  { id:8, desc:"Swiggy Order",     amount:320,   type:"debit",  cat:"Food",    date:"2026-04-25" },
];
const INIT_SUBJECTS = [
  { id:1, name:"Data Structures",    code:"CS301", cie:[78,82,0], att:{a:42,t:52}, target:85 },
  { id:2, name:"Operating Systems",  code:"CS302", cie:[65,71,0], att:{a:35,t:50}, target:80 },
  { id:3, name:"Database Mgmt",      code:"CS303", cie:[88,92,0], att:{a:48,t:52}, target:90 },
  { id:4, name:"Computer Networks",  code:"CS304", cie:[72,68,0], att:{a:30,t:48}, target:75 },
];
const INIT_EXERCISES = [
  { id:1, name:"Push-Ups",    sets:4, reps:15, cal:80,  group:"Chest", done:true  },
  { id:2, name:"Pull-Ups",    sets:3, reps:10, cal:70,  group:"Back",  done:true  },
  { id:3, name:"Squats",      sets:4, reps:20, cal:120, group:"Legs",  done:false },
  { id:4, name:"Plank",       sets:3, reps:1,  cal:30,  group:"Core",  done:false },
  { id:5, name:"Bicep Curls", sets:3, reps:12, cal:50,  group:"Arms",  done:false },
];
const INIT_EVENTS = [
  { id:1, title:"MLH Hackathon",           date:"2026-05-03", time:"09:00", type:"hackathon", priority:"high",     desc:"24-hr hackathon at IIT Bangalore" },
  { id:2, title:"Mid Semester Exams",      date:"2026-05-10", time:"10:00", type:"exam",       priority:"critical", desc:"CS301–CS304 exams" },
  { id:3, title:"ReactJS Meetup Bangalore",date:"2026-05-15", time:"18:00", type:"meetup",    priority:"medium",   desc:"Monthly React meetup @ WeWork" },
  { id:4, title:"Internship Deadline",     date:"2026-05-20", time:"23:59", type:"deadline",   priority:"high",     desc:"Apply to 5 target companies" },
  { id:5, title:"DBMS Project Due",        date:"2026-05-25", time:"17:00", type:"academic",   priority:"critical", desc:"Final project submission" },
];
const WEEK_NUTRITION = [
  {day:"Mon",cal:2100,prot:95,fiber:22},{day:"Tue",cal:1950,prot:88,fiber:19},
  {day:"Wed",cal:2300,prot:110,fiber:25},{day:"Thu",cal:1800,prot:82,fiber:20},
  {day:"Fri",cal:2050,prot:98,fiber:23},{day:"Sat",cal:2400,prot:105,fiber:18},
  {day:"Sun",cal:1750,prot:79,fiber:28},
];
const WEEK_SPEND = [
  {w:"W1",food:1200,travel:400,study:1299,fashion:0,  bills:12000},
  {w:"W2",food:850, travel:250,study:0,   fashion:2500,bills:0},
  {w:"W3",food:1100,travel:500,study:0,   fashion:0,   bills:0},
  {w:"W4",food:770, travel:350,study:0,   fashion:800, bills:0},
];
const WEEK_CALORIES_BURNED = [
  {day:"Mon",cal:380},{day:"Tue",cal:0},{day:"Wed",cal:420},
  {day:"Thu",cal:310},{day:"Fri",cal:450},{day:"Sat",cal:280},{day:"Sun",cal:150},
];
const LENDS = [
  { id:1, name:"Rahul", amount:500, type:"lent",     due:"2026-05-01" },
  { id:2, name:"Priya", amount:200, type:"borrowed",  due:"2026-04-30" },
];

/* ─────────────────────────────────────────────────────────────
   SHARED UI COMPONENTS
───────────────────────────────────────────────────────────── */
const ProgressRing = ({ value, max, color, size=80 }) => {
  const pct = Math.min((value/max)*100, 100);
  const r   = (size-10)/2;
  const c   = 2*Math.PI*r;
  return (
    <svg width={size} height={size} style={{transform:"rotate(-90deg)"}}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,.07)" strokeWidth="7"/>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth="7"
        strokeDasharray={c} strokeDashoffset={c-(pct/100)*c} strokeLinecap="round"
        style={{transition:"stroke-dashoffset .8s ease"}}/>
    </svg>
  );
};

const Bar_ = ({ value, max, color, h=7 }) => (
  <div style={{background:"rgba(255,255,255,.07)",borderRadius:999,height:h,overflow:"hidden"}}>
    <div style={{width:`${Math.min((value/max)*100,100)}%`,height:"100%",background:color,borderRadius:999,transition:"width .7s ease"}}/>
  </div>
);

const Badge = ({ children, color }) => (
  <span style={{fontSize:11,fontWeight:700,color,background:`${color}1A`,padding:"2px 8px",borderRadius:999,display:"inline-block"}}>{children}</span>
);

const Tip = ({ active, payload, label, T }) => {
  if (!active||!payload?.length) return null;
  return (
    <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:10,padding:"8px 12px",fontFamily:"Outfit,sans-serif"}}>
      <p style={{margin:"0 0 4px",fontSize:11,color:T.muted}}>{label}</p>
      {payload.map((p,i)=><p key={i} style={{margin:0,fontSize:12,fontWeight:700,color:p.color}}>{p.name}: {p.value}</p>)}
    </div>
  );
};

const Modal = ({ T, open, onClose, title, children }) => {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{position:"fixed",inset:0,background:"rgba(0,0,0,.75)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:20,backdropFilter:"blur(6px)"}}>
      <div onClick={e=>e.stopPropagation()} style={{background:T.card,borderRadius:20,padding:28,width:"100%",maxWidth:460,border:`1px solid ${T.border}`,maxHeight:"88vh",overflowY:"auto",fontFamily:"Outfit,sans-serif"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:22}}>
          <span style={{fontSize:17,fontWeight:800,color:T.text}}>{title}</span>
          <button onClick={onClose} style={{background:"none",border:"none",cursor:"pointer",color:T.muted,fontSize:20,lineHeight:1}}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
};

const Inp = ({ T, ...props }) => (
  <input {...props} style={{
    background:T.panel,border:`1px solid ${T.border}`,borderRadius:10,
    padding:"9px 13px",color:T.text,fontSize:13,width:"100%",
    outline:"none",fontFamily:"Outfit,sans-serif",
    boxSizing:"border-box",...(props.style||{})
  }}/>
);

const Sel = ({ T, children, ...props }) => (
  <select {...props} style={{
    background:T.panel,border:`1px solid ${T.border}`,borderRadius:10,
    padding:"9px 13px",color:T.text,fontSize:13,
    outline:"none",fontFamily:"Outfit,sans-serif",
    cursor:"pointer",boxSizing:"border-box",width:"100%",...(props.style||{})
  }}>{children}</select>
);

const Btn = ({ color="#00D68F", outline=false, children, style={}, ...props }) => (
  <button {...props} style={{
    background: outline ? "transparent" : color,
    color: outline ? color : "#000",
    border: `1.5px solid ${color}`,
    borderRadius:10,padding:"8px 18px",fontSize:13,fontWeight:700,
    cursor:"pointer",fontFamily:"Outfit,sans-serif",
    display:"inline-flex",alignItems:"center",gap:6,
    transition:"opacity .15s",userSelect:"none",...style
  }}>{children}</button>
);

const Card = ({ T, children, style={}, accent="" }) => (
  <div style={{
    background:T.card,border:`1px solid ${accent||T.border}`,
    borderRadius:16,padding:20,...style
  }}>{children}</div>
);

/* ─────────────────────────────────────────────────────────────
   AI HELPER
───────────────────────────────────────────────────────────── */
async function askClaude(prompt) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({
      model:"claude-sonnet-4-20250514", max_tokens:1000,
      messages:[{role:"user",content:prompt}]
    })
  });
  const d = await res.json();
  return d.content?.[0]?.text || "";
}

/* ─────────────────────────────────────────────────────────────
   DASHBOARD MODULE
───────────────────────────────────────────────────────────── */
function Dashboard({ T, onNav, meals, transactions, subjects, exercises, events }) {
  const [insight, setInsight] = useState("");
  const [loading, setLoading] = useState(false);

  const calConsumed = meals.filter(m=>m.done).reduce((a,m)=>a+m.cal,0);
  const exDone      = exercises.filter(e=>e.done).length;
  const calBurned   = exercises.filter(e=>e.done).reduce((a,e)=>a+e.cal,0);
  const balance     = transactions.reduce((a,t)=>a+(t.type==="credit"?t.amount:-t.amount),0);
  const avgCIE      = subjects.length ? Math.round(subjects.reduce((a,s)=>{const v=s.cie.filter(x=>x>0);return a+(v.length?v.reduce((x,y)=>x+y)/v.length:0)},0)/subjects.length) : 0;
  const criticalAtt = subjects.filter(s=>s.att.t>0&&Math.round(s.att.a/s.att.t*100)<75);
  const upcomingEvt = [...events].sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(0,3);

  const getDailyBrief = async () => {
    setLoading(true);
    try {
      const txt = await askClaude(
        `I'm a CS student. Today's stats: Calories ${calConsumed}/2200 kcal, Protein approx 85g/120g goal, Workout: ${exDone}/${exercises.length} exercises, ${calBurned} cal burned, Monthly Balance: ₹${balance.toLocaleString()}, Avg CIE: ${avgCIE}%, Critical attendance subjects: ${criticalAtt.map(s=>s.name).join(", ")||"none"}. 
Give me a sharp, motivational daily brief with top 3 priorities for today. Be direct, use emojis, keep it under 120 words.`
      );
      setInsight(txt);
    } catch {
      setInsight("🔥 Top priorities today:\n1. 📚 Attend OS lecture — attendance critical at 70%\n2. 💪 Complete remaining 3 workout exercises\n3. 🥗 Hit protein target — add chicken or dal to dinner\n\nYou're doing great on finances. Keep it up! 💰");
    }
    setLoading(false);
  };

  const radarData = [
    {axis:"Diet",    score:Math.round(calConsumed/2200*100)},
    {axis:"Workout", score:Math.round(exDone/exercises.length*100)},
    {axis:"Study",   score:avgCIE},
    {axis:"Money",   score:balance>0?70:30},
    {axis:"Planning",score:events.length>3?80:50},
  ];

  const alerts = [
    ...criticalAtt.map(s=>({icon:"🚨",msg:`${s.name}: ${Math.round(s.att.a/s.att.t*100)}% attendance — below 75%! Attend all remaining classes.`,color:ACCENT.workout,module:"study"})),
    ...upcomingEvt.filter(e=>e.priority==="critical").map(e=>({icon:"📅",msg:`${e.title} on ${e.date} — start preparing now!`,color:ACCENT.money,module:"calendar"})),
    exDone<exercises.length&&{icon:"💪",msg:`Workout incomplete — ${exercises.length-exDone} exercises remaining for today.`,color:ACCENT.study,module:"workout"},
  ].filter(Boolean).slice(0,4);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      {/* Hero */}
      <Card T={T} accent={`${ACCENT.diet}40`} style={{background:T.panel}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:12}}>
          <div>
            <h1 style={{margin:0,fontSize:28,fontWeight:800,color:T.text}}>Good morning <span style={{color:ACCENT.diet}}>✦</span></h1>
            <p style={{margin:"6px 0 0",color:T.muted,fontSize:14}}>Saturday, April 25 2026 · Your personal command center</p>
          </div>
          <Btn color={ACCENT.diet} onClick={getDailyBrief} style={{opacity:loading?.7:1}}>
            {loading?"⏳ Thinking...":"🧠 Daily AI Brief"}
          </Btn>
        </div>
        {insight && (
          <div style={{marginTop:16,padding:"14px 16px",background:`${ACCENT.diet}12`,borderRadius:12,fontSize:14,color:T.text,lineHeight:1.75,whiteSpace:"pre-line",border:`1px solid ${ACCENT.diet}25`}}>
            {insight}
          </div>
        )}
      </Card>

      {/* Quick Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:12}}>
        {[
          {label:"Calories",  value:`${calConsumed}`,    sub:"/2,200 kcal",  color:ACCENT.diet,     icon:"🥗", mod:"diet"},
          {label:"Balance",   value:`₹${(balance/1000).toFixed(1)}k`, sub:"this month", color:ACCENT.money,    icon:"💰", mod:"money"},
          {label:"Avg CIE",   value:`${avgCIE}%`,         sub:"target 85%",   color:ACCENT.study,    icon:"📚", mod:"study"},
          {label:"Workout",   value:`${exDone}/${exercises.length}`, sub:`${calBurned} kcal`, color:ACCENT.workout,  icon:"🏋️", mod:"workout"},
          {label:"Events",    value:`${events.length}`,   sub:`${events.filter(e=>e.priority==="critical").length} critical`, color:ACCENT.calendar, icon:"📅", mod:"calendar"},
        ].map(({label,value,sub,color,icon,mod})=>(
          <Card key={label} T={T} style={{textAlign:"center",cursor:"pointer"}} onClick={()=>onNav(mod)}>
            <div style={{fontSize:22,marginBottom:8}}>{icon}</div>
            <div style={{fontSize:22,fontWeight:800,color}}>{value}</div>
            <div style={{fontSize:12,fontWeight:600,color:T.text,marginTop:2}}>{label}</div>
            <div style={{fontSize:11,color:T.muted,marginTop:2}}>{sub}</div>
          </Card>
        ))}
      </div>

      {/* Charts row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1.3fr",gap:16}}>
        {/* Radar */}
        <Card T={T}>
          <p style={{margin:"0 0 4px",fontWeight:800,fontSize:14,color:T.text}}>📊 Life Balance Score</p>
          <p style={{margin:"0 0 12px",fontSize:12,color:T.muted}}>Today's cross-module performance</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke={T.border} />
              <PolarAngleAxis dataKey="axis" tick={{fill:T.muted,fontSize:11}} />
              <Radar dataKey="score" stroke={ACCENT.diet} fill={`${ACCENT.diet}25`} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </Card>

        {/* Weekly Activity */}
        <Card T={T}>
          <p style={{margin:"0 0 4px",fontWeight:800,fontSize:14,color:T.text}}>📈 Weekly Nutrition Trend</p>
          <p style={{margin:"0 0 12px",fontSize:12,color:T.muted}}>Calories & protein across the week</p>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={WEEK_NUTRITION}>
              <defs>
                <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={ACCENT.diet} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={ACCENT.diet} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="day" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} />
              <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} />
              <Tooltip content={<Tip T={T}/>} />
              <Area type="monotone" dataKey="cal" stroke={ACCENT.diet} fill="url(#gc)" strokeWidth={2.5} name="Calories" />
              <Line type="monotone" dataKey="prot" stroke={ACCENT.workout} strokeWidth={2} dot={false} name="Protein(g)" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Alerts */}
      {alerts.length>0 && (
        <Card T={T}>
          <p style={{margin:"0 0 12px",fontWeight:800,fontSize:14,color:T.text}}>⚠️ Critical Alerts</p>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {alerts.map(({icon,msg,color,module},i)=>(
              <div key={i} onClick={()=>onNav(module)} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 14px",background:`${color}10`,borderRadius:10,border:`1px solid ${color}22`,cursor:"pointer"}}>
                <span style={{fontSize:16}}>{icon}</span>
                <span style={{fontSize:13,color:T.text,flex:1}}>{msg}</span>
                <span style={{color:T.muted,fontSize:16}}>›</span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   DIET MODULE
───────────────────────────────────────────────────────────── */
function DietModule({ T }) {
  const [meals, setMeals]     = useState(INIT_MEALS);
  const [modal, setModal]     = useState(false);
  const [nm, setNm]           = useState({type:"breakfast",name:"",cal:"",prot:"",fiber:"",time:""});
  const [ai, setAi]           = useState("");
  const [aiLoad, setAiLoad]   = useState(false);

  const TARGETS = {cal:2200,prot:120,fiber:30};
  const logged  = meals.filter(m=>m.done);
  const tot     = logged.reduce((a,m)=>({cal:a.cal+m.cal,prot:a.prot+m.prot,fiber:a.fiber+m.fiber}),{cal:0,prot:0,fiber:0});

  const TYPE_META = {
    breakfast:{icon:"☀️",color:ACCENT.diet},
    lunch:    {icon:"🌤️",color:ACCENT.calendar},
    snack:    {icon:"⚡",color:ACCENT.money},
    dinner:   {icon:"🌙",color:ACCENT.workout},
  };

  const addMeal = () => {
    if (!nm.name||!nm.cal) return;
    setMeals([...meals,{...nm,id:Date.now(),cal:+nm.cal,prot:+nm.prot,fiber:+nm.fiber,done:false}]);
    setNm({type:"breakfast",name:"",cal:"",prot:"",fiber:"",time:""});
    setModal(false);
  };

  const getAI = async () => {
    setAiLoad(true);
    try {
      const txt = await askClaude(
        `Diet tracking: Calories ${tot.cal}/${TARGETS.cal}kcal, Protein ${tot.prot}g/${TARGETS.prot}g, Fiber ${tot.fiber}g/${TARGETS.fiber}g. Meals logged: ${logged.map(m=>m.name).join(", ")||"none"}. Give me 3 specific, actionable diet improvements for the rest of today. Use emojis. Under 130 words.`
      );
      setAi(txt);
    } catch {
      setAi("• 🥩 Add grilled chicken to dinner to hit protein target\n• 🥦 Include a serving of broccoli or spinach for fiber\n• 💧 Drink 500ml water before your next meal");
    }
    setAiLoad(false);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:800,color:T.text}}>🥗 Diet Tracker</h2>
          <p style={{margin:"4px 0 0",color:T.muted,fontSize:14}}>Daily nutrition log & targets</p>
        </div>
        <Btn color={ACCENT.diet} onClick={()=>setModal(true)}>＋ Add Meal</Btn>
      </div>

      {/* Macro rings */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {[
          {label:"Calories",val:tot.cal,max:TARGETS.cal,unit:"kcal",color:ACCENT.diet},
          {label:"Protein", val:tot.prot,max:TARGETS.prot,unit:"g",  color:ACCENT.workout},
          {label:"Fiber",   val:tot.fiber,max:TARGETS.fiber,unit:"g", color:ACCENT.money},
        ].map(({label,val,max,unit,color})=>(
          <Card key={label} T={T} style={{textAlign:"center"}}>
            <div style={{display:"flex",justifyContent:"center",position:"relative",marginBottom:8}}>
              <ProgressRing value={val} max={max} color={color} size={76}/>
              <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:11,fontWeight:800,color}}>
                {Math.round(val/max*100)}%
              </div>
            </div>
            <div style={{fontSize:20,fontWeight:800,color:T.text}}>{val}<span style={{fontSize:12,color:T.muted}}>{unit}</span></div>
            <div style={{fontSize:12,color:T.muted}}>{label}</div>
            <div style={{fontSize:11,color,marginTop:3,fontWeight:600}}>{max-val}{unit} remaining</div>
          </Card>
        ))}
      </div>

      {/* Meal groups */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {["breakfast","lunch","snack","dinner"].map(type=>{
          const {icon,color} = TYPE_META[type];
          const list = meals.filter(m=>m.type===type);
          return (
            <Card key={type} T={T}>
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:14}}>
                <span style={{fontSize:17}}>{icon}</span>
                <span style={{fontWeight:700,fontSize:14,color:T.text,textTransform:"capitalize"}}>{type}</span>
                <Badge color={color}>{list.reduce((a,m)=>a+m.cal,0)} kcal</Badge>
              </div>
              {list.length===0&&<p style={{color:T.muted,fontSize:13,margin:0}}>No meals yet</p>}
              {list.map(m=>(
                <div key={m.id} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderTop:`1px solid ${T.border}`}}>
                  <div onClick={()=>setMeals(meals.map(x=>x.id===m.id?{...x,done:!x.done}:x))}
                    style={{width:18,height:18,borderRadius:6,border:`2px solid ${m.done?color:T.border}`,background:m.done?color:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:10,fontWeight:900,color:"#000"}}>
                    {m.done?"✓":""}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:600,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{m.name}</div>
                    <div style={{fontSize:11,color:T.muted}}>{m.cal}kcal · {m.prot}g pro · {m.fiber}g fiber · {m.time}</div>
                  </div>
                  <button onClick={()=>setMeals(meals.filter(x=>x.id!==m.id))} style={{background:"none",border:"none",cursor:"pointer",color:T.muted,fontSize:14,lineHeight:1}}>×</button>
                </div>
              ))}
            </Card>
          );
        })}
      </div>

      {/* Weekly chart */}
      <Card T={T}>
        <p style={{margin:"0 0 16px",fontWeight:800,fontSize:14,color:T.text}}>📊 Weekly Nutrition Overview</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={WEEK_NUTRITION} barGap={2}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="day" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} />
            <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} />
            <Tooltip content={<Tip T={T}/>} />
            <Bar dataKey="cal"   fill={ACCENT.diet}    name="Calories" radius={[4,4,0,0]} barSize={14}/>
            <Bar dataKey="prot"  fill={ACCENT.workout} name="Protein"  radius={[4,4,0,0]} barSize={14}/>
            <Bar dataKey="fiber" fill={ACCENT.money}   name="Fiber"    radius={[4,4,0,0]} barSize={14}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* AI Coach */}
      <Card T={T} accent={`${ACCENT.diet}40`} style={{background:`${ACCENT.diet}06`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:ai?12:0}}>
          <span style={{fontWeight:800,fontSize:14,color:T.text}}>🤖 AI Diet Coach</span>
          <Btn color={ACCENT.diet} onClick={getAI} style={{opacity:aiLoad?.7:1}}>{aiLoad?"Analyzing...":"✦ Get Suggestions"}</Btn>
        </div>
        {ai&&<div style={{fontSize:13,color:T.text,lineHeight:1.75,whiteSpace:"pre-line"}}>{ai}</div>}
        {!ai&&<p style={{margin:"8px 0 0",fontSize:12,color:T.muted}}>Click to get personalized suggestions based on today's intake.</p>}
      </Card>

      <Modal T={T} open={modal} onClose={()=>setModal(false)} title="🥗 Add New Meal">
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          <div>
            <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>Meal Type</label>
            <Sel T={T} value={nm.type} onChange={e=>setNm({...nm,type:e.target.value})}>
              {["breakfast","lunch","snack","dinner"].map(t=><option key={t} value={t}>{TYPE_META[t].icon} {t.charAt(0).toUpperCase()+t.slice(1)}</option>)}
            </Sel>
          </div>
          {[{k:"name",l:"Meal Name",p:"e.g., Oats with Banana"},{k:"cal",l:"Calories (kcal)",p:"e.g., 420",tp:"number"},{k:"prot",l:"Protein (g)",p:"e.g., 18",tp:"number"},{k:"fiber",l:"Fiber (g)",p:"e.g., 6",tp:"number"},{k:"time",l:"Time",p:"",tp:"time"}].map(({k,l,p,tp="text"})=>(
            <div key={k}>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
              <Inp T={T} type={tp} placeholder={p} value={nm[k]} onChange={e=>setNm({...nm,[k]:e.target.value})}/>
            </div>
          ))}
          <Btn color={ACCENT.diet} onClick={addMeal} style={{justifyContent:"center",marginTop:6}}>Add Meal</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   MONEY MODULE
───────────────────────────────────────────────────────────── */
function MoneyModule({ T }) {
  const [txns, setTxns]     = useState(INIT_TXN);
  const [modal, setModal]   = useState(false);
  const [nt, setNt]         = useState({desc:"",amount:"",type:"debit",cat:"Food",date:new Date().toISOString().split("T")[0]});
  const [ai, setAi]         = useState("");
  const [aiLoad, setAiLoad] = useState(false);

  const CATS    = ["Food","Travel","Study","Fashion","Bills","Income","Others"];
  const CAT_CLR = {Food:"#F59E0B",Travel:"#4DA6FF",Study:"#B27FFF",Fashion:"#FF6B6B",Bills:"#EF4444",Income:"#00D68F",Others:"#5E738A"};
  const CAT_ICN = {Food:"🍕",Travel:"🚇",Study:"📚",Fashion:"👔",Bills:"📄",Income:"💼",Others:"📦"};

  const credit = txns.filter(t=>t.type==="credit").reduce((a,t)=>a+t.amount,0);
  const debit  = txns.filter(t=>t.type==="debit" ).reduce((a,t)=>a+t.amount,0);
  const bal    = credit - debit;

  const pieData = CATS.filter(c=>c!=="Income").map(c=>({
    name:c, value:txns.filter(t=>t.cat===c&&t.type==="debit").reduce((a,t)=>a+t.amount,0)
  })).filter(c=>c.value>0);

  const addTxn = () => {
    if (!nt.desc||!nt.amount) return;
    setTxns([{...nt,id:Date.now(),amount:+nt.amount},...txns]);
    setNt({desc:"",amount:"",type:"debit",cat:"Food",date:new Date().toISOString().split("T")[0]});
    setModal(false);
  };

  const getAI = async () => {
    setAiLoad(true);
    try {
      const breakdown = pieData.map(c=>`${c.name}: ₹${c.value}`).join(", ");
      const txt = await askClaude(
        `Monthly finances: Income ₹${credit}, Expenses ₹${debit}, Balance ₹${bal}. Breakdown: ${breakdown}. Give 3 specific saving tips & financial insights. Emojis, under 130 words.`
      );
      setAi(txt);
    } catch {
      setAi("• 🍔 Food spending at 22% of income — try cooking at home 3×/week\n• 💡 Cut bills by ₹1,500 — unsubscribe unused services\n• 📚 The Udemy course is a strong investment — keep it up!");
    }
    setAiLoad(false);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:800,color:T.text}}>💰 Money Tracker</h2>
          <p style={{margin:"4px 0 0",color:T.muted,fontSize:14}}>April 2026 · Income, expenses & lending</p>
        </div>
        <Btn color={ACCENT.money} onClick={()=>setModal(true)}>＋ Add Transaction</Btn>
      </div>

      {/* Summary */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {[
          {label:"Total Income",value:`₹${credit.toLocaleString()}`,icon:"📈",color:ACCENT.diet},
          {label:"Total Spent", value:`₹${debit.toLocaleString()}`,  icon:"📉",color:ACCENT.workout},
          {label:"Net Balance", value:`₹${bal.toLocaleString()}`,    icon:"💳",color:bal>=0?ACCENT.diet:ACCENT.workout},
        ].map(({label,value,icon,color})=>(
          <Card key={label} T={T} style={{textAlign:"center"}}>
            <div style={{fontSize:24,marginBottom:8}}>{icon}</div>
            <div style={{fontSize:22,fontWeight:800,color}}>{value}</div>
            <div style={{fontSize:12,color:T.muted,marginTop:4}}>{label}</div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Card T={T}>
          <p style={{margin:"0 0 4px",fontWeight:800,fontSize:14,color:T.text}}>Category Breakdown</p>
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={82} paddingAngle={3} dataKey="value">
                {pieData.map(e=><Cell key={e.name} fill={CAT_CLR[e.name]||"#5E738A"}/>)}
              </Pie>
              <Tooltip content={({active,payload})=>active&&payload?.length?(
                <div style={{background:T.card,border:`1px solid ${T.border}`,borderRadius:8,padding:"7px 12px",fontSize:12,color:T.text,fontFamily:"Outfit,sans-serif"}}>
                  {payload[0].name}: ₹{payload[0].value.toLocaleString()}
                </div>
              ):null}/>
            </PieChart>
          </ResponsiveContainer>
          <div style={{display:"flex",flexWrap:"wrap",gap:"6px 14px"}}>
            {pieData.map(c=>(
              <div key={c.name} style={{display:"flex",alignItems:"center",gap:4}}>
                <div style={{width:8,height:8,borderRadius:2,background:CAT_CLR[c.name]||"#5E738A"}}/>
                <span style={{fontSize:11,color:T.muted}}>{c.name} ₹{c.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card T={T}>
          <p style={{margin:"0 0 4px",fontWeight:800,fontSize:14,color:T.text}}>Weekly Spending</p>
          <ResponsiveContainer width="100%" height={210}>
            <BarChart data={WEEK_SPEND}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
              <XAxis dataKey="w" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip content={<Tip T={T}/>}/>
              <Bar dataKey="food"    fill={CAT_CLR.Food}    name="Food"    radius={[3,3,0,0]} barSize={9}/>
              <Bar dataKey="travel"  fill={CAT_CLR.Travel}  name="Travel"  radius={[3,3,0,0]} barSize={9}/>
              <Bar dataKey="fashion" fill={CAT_CLR.Fashion} name="Fashion" radius={[3,3,0,0]} barSize={9}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Transactions + Lending */}
      <div style={{display:"grid",gridTemplateColumns:"1.8fr 1fr",gap:16}}>
        <Card T={T}>
          <p style={{margin:"0 0 14px",fontWeight:800,fontSize:14,color:T.text}}>Recent Transactions</p>
          {txns.slice(0,7).map(tx=>(
            <div key={tx.id} style={{display:"flex",alignItems:"center",gap:12,padding:"9px 0",borderBottom:`1px solid ${T.border}`}}>
              <div style={{width:36,height:36,borderRadius:10,background:`${CAT_CLR[tx.cat]||"#5E738A"}1A`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>
                {CAT_ICN[tx.cat]||"📦"}
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{fontSize:13,fontWeight:600,color:T.text}}>{tx.desc}</div>
                <div style={{fontSize:11,color:T.muted}}>{tx.date} · {tx.cat}</div>
              </div>
              <div style={{fontWeight:800,fontSize:14,color:tx.type==="credit"?ACCENT.diet:ACCENT.workout,flexShrink:0}}>
                {tx.type==="credit"?"+":"-"}₹{tx.amount.toLocaleString()}
              </div>
              <button onClick={()=>setTxns(txns.filter(t=>t.id!==tx.id))} style={{background:"none",border:"none",cursor:"pointer",color:T.muted,fontSize:14}}>×</button>
            </div>
          ))}
        </Card>

        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <Card T={T}>
            <p style={{margin:"0 0 12px",fontWeight:800,fontSize:14,color:T.text}}>🤝 Lending Tracker</p>
            {LENDS.map(l=>(
              <div key={l.id} style={{padding:"9px 0",borderBottom:`1px solid ${T.border}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <span style={{fontSize:13,fontWeight:700,color:T.text}}>{l.name}</span>
                  <span style={{fontSize:13,fontWeight:800,color:l.type==="lent"?ACCENT.diet:ACCENT.workout}}>
                    {l.type==="lent"?"+":"-"}₹{l.amount}
                  </span>
                </div>
                <div style={{fontSize:11,color:T.muted,marginTop:2}}>
                  {l.type==="lent"?"They owe you":"You owe them"} · Due {l.due}
                </div>
              </div>
            ))}
          </Card>

          <Card T={T} accent={`${ACCENT.money}40`} style={{background:`${ACCENT.money}06`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
              <span style={{fontWeight:800,fontSize:13,color:T.text}}>🤖 AI Finance Tips</span>
              <Btn color={ACCENT.money} onClick={getAI} style={{padding:"6px 12px",fontSize:11,opacity:aiLoad?.7:1}}>
                {aiLoad?"...":"✦"}
              </Btn>
            </div>
            {ai?<div style={{fontSize:12,color:T.text,lineHeight:1.75,whiteSpace:"pre-line"}}>{ai}</div>
              :<p style={{margin:0,fontSize:12,color:T.muted}}>Click for AI-powered financial insights.</p>}
          </Card>
        </div>
      </div>

      <Modal T={T} open={modal} onClose={()=>setModal(false)} title="💰 Add Transaction">
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[{k:"desc",l:"Description",p:"e.g., Swiggy Order"},{k:"amount",l:"Amount (₹)",p:"e.g., 320",tp:"number"}].map(({k,l,p,tp="text"})=>(
              <div key={k}>
                <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
                <Inp T={T} type={tp} placeholder={p} value={nt[k]} onChange={e=>setNt({...nt,[k]:e.target.value})}/>
              </div>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            <div>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>Type</label>
              <Sel T={T} value={nt.type} onChange={e=>setNt({...nt,type:e.target.value})}>
                <option value="debit">💸 Debit</option>
                <option value="credit">💰 Credit</option>
              </Sel>
            </div>
            <div>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>Category</label>
              <Sel T={T} value={nt.cat} onChange={e=>setNt({...nt,cat:e.target.value})}>
                {CATS.map(c=><option key={c} value={c}>{c}</option>)}
              </Sel>
            </div>
          </div>
          <div>
            <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>Date</label>
            <Inp T={T} type="date" value={nt.date} onChange={e=>setNt({...nt,date:e.target.value})}/>
          </div>
          <Btn color={ACCENT.money} onClick={addTxn} style={{justifyContent:"center",marginTop:6}}>Add Transaction</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   STUDY MODULE
───────────────────────────────────────────────────────────── */
function StudyModule({ T }) {
  const [subs, setSubs]     = useState(INIT_SUBJECTS);
  const [modal, setModal]   = useState(false);
  const [ns, setNs]         = useState({name:"",code:"",target:85});
  const [notes, setNotes]   = useState("📌 Senior Advice: Focus on OS processes & deadlocks for CIE-3\n⚡ Strategy: Solve last 5 years papers for Data Structures\n🎯 Priority: DBMS ER diagrams — high weightage");
  const [ai, setAi]         = useState("");
  const [aiLoad, setAiLoad] = useState(false);

  const getAtt   = s => s.att.t>0 ? Math.round(s.att.a/s.att.t*100) : 0;
  const getAvg   = s => { const v=s.cie.filter(x=>x>0); return v.length?Math.round(v.reduce((a,b)=>a+b)/v.length):0; };
  const getNeed  = s => { const done=s.cie.filter(x=>x>0).length; const rem=3-done; if(!rem) return 0; const cur=s.cie.reduce((a,b)=>a+b,0); return Math.max(0,Math.round((s.target*3-cur)/rem)); };
  const getPred  = s => { const avg=getAvg(s); if(avg>=90)return{grade:"A+",color:ACCENT.diet}; if(avg>=80)return{grade:"A",color:ACCENT.diet}; if(avg>=70)return{grade:"B",color:ACCENT.money}; return{grade:"C",color:ACCENT.workout}; };

  const updateCIE = (id,i,v) => setSubs(subs.map(s=>s.id===id?{...s,cie:s.cie.map((m,j)=>j===i?+v:m)}:s));
  const updateAtt = (id,k,v) => setSubs(subs.map(s=>s.id===id?{...s,att:{...s.att,[k]:+v}}:s));

  const addSub = () => {
    if (!ns.name) return;
    setSubs([...subs,{id:Date.now(),...ns,target:+ns.target,cie:[0,0,0],att:{a:0,t:0}}]);
    setNs({name:"",code:"",target:85}); setModal(false);
  };

  const getAI = async () => {
    setAiLoad(true);
    try {
      const info = subs.map(s=>`${s.name}: CIE avg ${getAvg(s)}/100, Attendance ${getAtt(s)}%, Target ${s.target}%`).join("; ");
      const txt  = await askClaude(
        `CS student subjects: ${info}. Give 4 specific study strategies & grade predictions. Highlight urgent attention subjects. Emojis, direct, under 180 words.`
      );
      setAi(txt);
    } catch {
      setAi("• 🚨 Computer Networks: Attendance critical — attend ALL remaining classes\n• 📚 Data Structures: Strong — maintain consistency and target graph topics\n• 🎯 DBMS: Excellent — keep this up, focus on normalization\n• ⚡ OS: Need 20+ in CIE-3 to reach target");
    }
    setAiLoad(false);
  };

  const perfData = subs.map(s=>({name:s.name.split(" ")[0],cie1:s.cie[0],cie2:s.cie[1],target:s.target}));

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:800,color:T.text}}>📚 Study Tracker</h2>
          <p style={{margin:"4px 0 0",color:T.muted,fontSize:14}}>Marks, attendance & exam strategy</p>
        </div>
        <Btn color={ACCENT.study} onClick={()=>setModal(true)}>＋ Add Subject</Btn>
      </div>

      {/* Subject cards */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {subs.map(sub=>{
          const att=getAtt(sub), avg=getAvg(sub), need=getNeed(sub), pred=getPred(sub);
          const warn=att<75&&sub.att.t>0;
          return (
            <Card key={sub.id} T={T} accent={warn?`${ACCENT.workout}50`:T.border}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:14}}>
                <div>
                  <div style={{fontWeight:800,fontSize:14,color:T.text}}>{sub.name}</div>
                  <div style={{fontSize:11,color:T.muted}}>{sub.code}</div>
                </div>
                <div style={{display:"flex",gap:6,alignItems:"flex-start"}}>
                  <Badge color={ACCENT.study}>Avg {avg}%</Badge>
                  <Badge color={pred.color}>{pred.grade}</Badge>
                  {warn&&<Badge color={ACCENT.workout}>⚠️ Att</Badge>}
                </div>
              </div>

              {/* Attendance */}
              <div style={{marginBottom:14}}>
                <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                  <span style={{fontSize:12,color:T.muted}}>Attendance</span>
                  <span style={{fontSize:12,fontWeight:700,color:warn?ACCENT.workout:ACCENT.diet}}>
                    {sub.att.a}/{sub.att.t} ({att}%)
                  </span>
                </div>
                <Bar_ value={sub.att.a} max={Math.max(sub.att.t,1)} color={warn?ACCENT.workout:ACCENT.diet}/>
                <div style={{display:"flex",gap:8,marginTop:8}}>
                  <Inp T={T} type="number" placeholder="Attended" value={sub.att.a||""} onChange={e=>updateAtt(sub.id,"a",e.target.value)} style={{flex:1,padding:"6px 10px"}}/>
                  <Inp T={T} type="number" placeholder="Total"    value={sub.att.t||""} onChange={e=>updateAtt(sub.id,"t",e.target.value)} style={{flex:1,padding:"6px 10px"}}/>
                </div>
                {warn&&sub.att.t>0&&(
                  <div style={{marginTop:8,padding:"6px 10px",background:`${ACCENT.workout}12`,borderRadius:8,fontSize:11,color:ACCENT.workout,fontWeight:700}}>
                    Need {Math.ceil(0.75*sub.att.t - sub.att.a)} more classes to clear 75%
                  </div>
                )}
              </div>

              {/* CIE marks */}
              <div>
                <div style={{fontSize:12,color:T.muted,marginBottom:8}}>CIE Marks (out of 100)</div>
                <div style={{display:"flex",gap:8}}>
                  {sub.cie.map((mk,i)=>(
                    <div key={i} style={{flex:1}}>
                      <div style={{fontSize:11,color:T.muted,marginBottom:4}}>CIE {i+1}</div>
                      <Inp T={T} type="number" min="0" max="100" placeholder="—" value={mk||""}
                        style={{padding:"6px 8px",textAlign:"center",color:mk>0?ACCENT.study:T.muted}}
                        onChange={e=>updateCIE(sub.id,i,e.target.value)}/>
                    </div>
                  ))}
                </div>
                {need>0&&(
                  <div style={{marginTop:10,padding:"7px 10px",background:`${ACCENT.study}12`,borderRadius:8,fontSize:12,color:ACCENT.study,fontWeight:700}}>
                    🎯 Need {need}+ in remaining CIEs to reach {sub.target}% target
                  </div>
                )}
              </div>

              <button onClick={()=>setSubs(subs.filter(s=>s.id!==sub.id))}
                style={{marginTop:12,width:"100%",background:"none",border:`1px solid ${ACCENT.workout}50`,borderRadius:8,padding:"6px 0",fontSize:12,color:ACCENT.workout,cursor:"pointer",fontFamily:"Outfit,sans-serif"}}>
                Remove Subject
              </button>
            </Card>
          );
        })}
      </div>

      {/* Performance Chart */}
      <Card T={T}>
        <p style={{margin:"0 0 14px",fontWeight:800,fontSize:14,color:T.text}}>📊 Performance Overview</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={perfData}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
            <XAxis dataKey="name" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
            <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false} domain={[0,100]}/>
            <Tooltip content={<Tip T={T}/>}/>
            <Bar dataKey="cie1" fill={ACCENT.study}    name="CIE 1" radius={[4,4,0,0]} barSize={14}/>
            <Bar dataKey="cie2" fill={ACCENT.calendar} name="CIE 2" radius={[4,4,0,0]} barSize={14}/>
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Notes */}
      <Card T={T}>
        <p style={{margin:"0 0 10px",fontWeight:800,fontSize:14,color:T.text}}>📝 Strategy & Senior Advice</p>
        <textarea value={notes} onChange={e=>setNotes(e.target.value)}
          style={{background:T.panel,border:`1px solid ${T.border}`,borderRadius:10,padding:"10px 13px",color:T.text,fontSize:13,width:"100%",minHeight:110,resize:"vertical",fontFamily:"Outfit,sans-serif",lineHeight:1.7,boxSizing:"border-box",outline:"none"}}
          placeholder="Add senior advice, exam strategies, important topics..."/>
      </Card>

      {/* AI Coach */}
      <Card T={T} accent={`${ACCENT.study}40`} style={{background:`${ACCENT.study}06`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:ai?12:0}}>
          <span style={{fontWeight:800,fontSize:14,color:T.text}}>🤖 AI Study Strategist</span>
          <Btn color={ACCENT.study} onClick={getAI} style={{opacity:aiLoad?.7:1}}>
            {aiLoad?"Analyzing...":"🧠 Analyze Performance"}
          </Btn>
        </div>
        {ai&&<div style={{fontSize:13,color:T.text,lineHeight:1.75,whiteSpace:"pre-line"}}>{ai}</div>}
        {!ai&&<p style={{margin:"8px 0 0",fontSize:12,color:T.muted}}>Click for AI-powered study strategies & grade predictions based on current performance.</p>}
      </Card>

      <Modal T={T} open={modal} onClose={()=>setModal(false)} title="📚 Add Subject">
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          {[{k:"name",l:"Subject Name",p:"e.g., Data Structures"},{k:"code",l:"Subject Code",p:"e.g., CS301"},{k:"target",l:"Target Score (%)",p:"e.g., 85",tp:"number"}].map(({k,l,p,tp="text"})=>(
            <div key={k}>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
              <Inp T={T} type={tp} placeholder={p} value={ns[k]} onChange={e=>setNs({...ns,[k]:e.target.value})}/>
            </div>
          ))}
          <Btn color={ACCENT.study} onClick={addSub} style={{justifyContent:"center",marginTop:6}}>Add Subject</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   WORKOUT MODULE
───────────────────────────────────────────────────────────── */
function WorkoutModule({ T }) {
  const [exs, setExs]       = useState(INIT_EXERCISES);
  const [modal, setModal]   = useState(false);
  const [ne, setNe]         = useState({name:"",sets:"",reps:"",cal:"",group:"Chest"});
  const [goal, setGoal]     = useState("muscle_gain");
  const [ai, setAi]         = useState("");
  const [aiLoad, setAiLoad] = useState(false);

  const GROUPS    = ["Chest","Back","Legs","Shoulders","Arms","Core","Cardio"];
  const GRP_CLR   = {Chest:"#FF6B6B",Back:"#F59E0B",Legs:"#4DA6FF",Shoulders:"#B27FFF",Arms:"#00D68F",Core:"#F97316",Cardio:"#EF4444"};
  const CAL_GOAL  = 400;
  const PROT_GOAL = 180;
  const PROT_DONE = 120;

  const done     = exs.filter(e=>e.done);
  const calBurned= done.reduce((a,e)=>a+e.cal,0);

  const toggle = id => setExs(exs.map(e=>e.id===id?{...e,done:!e.done}:e));

  const addEx = () => {
    if (!ne.name) return;
    setExs([...exs,{...ne,id:Date.now(),sets:+ne.sets,reps:+ne.reps,cal:+ne.cal,done:false}]);
    setNe({name:"",sets:"",reps:"",cal:"",group:"Chest"}); setModal(false);
  };

  const getAI = async () => {
    setAiLoad(true);
    try {
      const completed = done.map(e=>e.name).join(", ")||"none";
      const remaining = exs.filter(e=>!e.done).map(e=>e.name).join(", ")||"none";
      const txt = await askClaude(
        `Fitness goal: ${goal.replace("_"," ")}. Completed: ${completed}. Remaining: ${remaining}. Cal burned: ${calBurned}/${CAL_GOAL}. Protein: ${PROT_DONE}g/${PROT_GOAL}g. Suggest: 1) best pre/post workout meal, 2) form tips for remaining exercises, 3) recovery advice. Emojis, under 160 words.`
      );
      setAi(txt);
    } catch {
      setAi("🥑 Pre-workout: Banana + peanut butter (30 min before)\n💪 Squats: keep chest up, knees track over toes, go to parallel\n🍗 Post-workout: Chicken + rice within 30 min of finishing\n😴 Recovery: 8 hours sleep + drink 3L water today");
    }
    setAiLoad(false);
  };

  const weekData = [...WEEK_CALORIES_BURNED.slice(0,-1), {day:"Today",cal:calBurned}];

  const PLANS = {
    muscle_gain: ["Bench Press","Deadlift","Barbell Row","Overhead Press","Squat"],
    fat_loss:    ["HIIT Cardio 20min","Burpees","Jump Rope","Mountain Climbers","Box Jumps"],
    maintenance: ["Push-Ups","Pull-Ups","Squats","Plank","Bicycle Crunches"],
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:800,color:T.text}}>🏋️ Workout Tracker</h2>
          <p style={{margin:"4px 0 0",color:T.muted,fontSize:14}}>Today's fitness session & progress</p>
        </div>
        <div style={{display:"flex",gap:10}}>
          <Sel T={T} value={goal} onChange={e=>setGoal(e.target.value)} style={{width:"auto"}}>
            <option value="muscle_gain">💪 Muscle Gain</option>
            <option value="fat_loss">🔥 Fat Loss</option>
            <option value="maintenance">⚖️ Maintenance</option>
          </Sel>
          <Btn color={ACCENT.workout} onClick={()=>setModal(true)}>＋ Add Exercise</Btn>
        </div>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        {[
          {label:"Calories Burned",  val:calBurned,  max:CAL_GOAL,  unit:"kcal", color:ACCENT.workout},
          {label:"Protein Consumed", val:PROT_DONE,  max:PROT_GOAL, unit:"g",    color:ACCENT.diet},
        ].map(({label,val,max,unit,color})=>(
          <Card key={label} T={T} style={{textAlign:"center"}}>
            <div style={{display:"flex",justifyContent:"center",position:"relative",marginBottom:8}}>
              <ProgressRing value={val} max={max} color={color} size={76}/>
              <div style={{position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontSize:11,fontWeight:800,color}}>
                {Math.round(val/max*100)}%
              </div>
            </div>
            <div style={{fontSize:20,fontWeight:800,color:T.text}}>{val}<span style={{fontSize:12,color:T.muted}}>{unit}</span></div>
            <div style={{fontSize:12,color:T.muted}}>{label}</div>
            <div style={{fontSize:11,color,marginTop:3,fontWeight:600}}>{max-val}{unit} to go</div>
          </Card>
        ))}
        <Card key="progress" T={T} style={{textAlign:"center"}}>
          <div style={{fontSize:34,fontWeight:800,color:ACCENT.study,margin:"4px 0 8px"}}>{done.length}/{exs.length}</div>
          <div style={{fontSize:12,color:T.muted,marginBottom:10}}>Exercises Done</div>
          <Bar_ value={done.length} max={exs.length||1} color={ACCENT.study}/>
        </Card>
      </div>

      {/* Exercise list */}
      <Card T={T}>
        <p style={{margin:"0 0 14px",fontWeight:800,fontSize:14,color:T.text}}>Today's Exercise Plan</p>
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {exs.map(ex=>(
            <div key={ex.id} style={{display:"flex",alignItems:"center",gap:12,padding:"11px 13px",borderRadius:12,background:ex.done?`${ACCENT.workout}10`:T.panel,border:`1px solid ${ex.done?ACCENT.workout+"30":T.border}`,transition:"all .2s",opacity:ex.done?.8:1}}>
              <div onClick={()=>toggle(ex.id)} style={{width:22,height:22,borderRadius:"50%",border:`2px solid ${ex.done?ACCENT.workout:T.border}`,background:ex.done?ACCENT.workout:"transparent",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0,fontSize:11,fontWeight:900,color:"#000"}}>
                {ex.done?"✓":""}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:14,fontWeight:700,color:T.text,textDecoration:ex.done?"line-through":"none"}}>{ex.name}</div>
                <div style={{fontSize:11,color:T.muted}}>{ex.sets} sets × {ex.reps} {ex.reps===1?"min hold":"reps"} · {ex.cal} kcal</div>
              </div>
              <Badge color={GRP_CLR[ex.group]||"#5E738A"}>{ex.group}</Badge>
              <button onClick={()=>setExs(exs.filter(e=>e.id!==ex.id))} style={{background:"none",border:"none",cursor:"pointer",color:T.muted,fontSize:14}}>×</button>
            </div>
          ))}
        </div>
      </Card>

      {/* Charts + AI */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        <Card T={T}>
          <p style={{margin:"0 0 14px",fontWeight:800,fontSize:14,color:T.text}}>📊 Weekly Calories Burned</p>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={weekData}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border}/>
              <XAxis dataKey="day" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip content={<Tip T={T}/>}/>
              <Bar dataKey="cal" fill={ACCENT.workout} radius={[6,6,0,0]} name="Calories" barSize={22}/>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card T={T} accent={`${ACCENT.workout}40`} style={{background:`${ACCENT.workout}06`}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
            <span style={{fontWeight:800,fontSize:13,color:T.text}}>🤖 AI Fitness Coach</span>
            <Btn color={ACCENT.workout} onClick={getAI} style={{padding:"7px 13px",fontSize:12,opacity:aiLoad?.7:1}}>
              {aiLoad?"...":"⚡ Advise"}
            </Btn>
          </div>
          {ai?<div style={{fontSize:12,color:T.text,lineHeight:1.75,whiteSpace:"pre-line"}}>{ai}</div>:(
            <div>
              <p style={{color:T.muted,fontSize:12,margin:"0 0 12px"}}>Get personalized workout advice, meal timing & recovery tips.</p>
              <div style={{padding:"9px 12px",background:`${ACCENT.diet}12`,borderRadius:10}}>
                <p style={{margin:0,fontSize:12,color:ACCENT.diet,fontWeight:700}}>🥑 Pre-workout tip: Eat a banana 30 min before training</p>
              </div>
              <div style={{marginTop:10}}>
                <p style={{margin:"0 0 6px",fontSize:11,color:T.muted,fontWeight:700}}>Suggested for {goal.replace("_"," ")} goal:</p>
                {PLANS[goal].map(p=>(
                  <div key={p} style={{fontSize:12,color:T.text,padding:"3px 0",display:"flex",alignItems:"center",gap:6}}>
                    <span style={{color:ACCENT.workout}}>›</span>{p}
                  </div>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>

      <Modal T={T} open={modal} onClose={()=>setModal(false)} title="🏋️ Add Exercise">
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          {[{k:"name",l:"Exercise Name",p:"e.g., Push-Ups"},{k:"sets",l:"Sets",p:"e.g., 4",tp:"number"},{k:"reps",l:"Reps / Duration",p:"e.g., 15",tp:"number"},{k:"cal",l:"Calories Burned",p:"e.g., 80",tp:"number"}].map(({k,l,p,tp="text"})=>(
            <div key={k}>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
              <Inp T={T} type={tp} placeholder={p} value={ne[k]} onChange={e=>setNe({...ne,[k]:e.target.value})}/>
            </div>
          ))}
          <div>
            <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>Muscle Group</label>
            <Sel T={T} value={ne.group} onChange={e=>setNe({...ne,group:e.target.value})}>
              {GROUPS.map(g=><option key={g} value={g}>{g}</option>)}
            </Sel>
          </div>
          <Btn color={ACCENT.workout} onClick={addEx} style={{justifyContent:"center",marginTop:6}}>Add Exercise</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   CALENDAR MODULE
───────────────────────────────────────────────────────────── */
function CalendarModule({ T }) {
  const [events, setEvents] = useState(INIT_EVENTS);
  const [month, setMonth]   = useState(new Date(2026,4,1));
  const [modal, setModal]   = useState(false);
  const [ne, setNe]         = useState({title:"",date:"",time:"",type:"event",priority:"medium",desc:""});
  const [ai, setAi]         = useState("");
  const [aiLoad, setAiLoad] = useState(false);
  const [selected, setSel]  = useState(null);

  const TYPE_CLR = {hackathon:ACCENT.diet,exam:ACCENT.workout,meetup:ACCENT.study,deadline:ACCENT.money,academic:ACCENT.calendar,event:"#5E738A"};
  const PRIO_CLR = {critical:"#EF4444",high:ACCENT.money,medium:ACCENT.study,low:"#5E738A"};
  const TYPES    = ["hackathon","exam","meetup","deadline","academic","event"];

  const yr=month.getFullYear(), mo=month.getMonth();
  const daysInMo = new Date(yr,mo+1,0).getDate();
  const firstDay  = new Date(yr,mo,1).getDay();
  const moName    = month.toLocaleString("default",{month:"long",year:"numeric"});

  const eventsOn = day => {
    const ds = `${yr}-${String(mo+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    return events.filter(e=>e.date===ds);
  };
  const upcoming = [...events].sort((a,b)=>new Date(a.date)-new Date(b.date)).slice(0,6);

  const addEv = () => {
    if (!ne.title||!ne.date) return;
    setEvents([...events,{...ne,id:Date.now()}]);
    setNe({title:"",date:"",time:"",type:"event",priority:"medium",desc:""});
    setModal(false);
  };

  const selEvents = selected ? eventsOn(selected) : [];

  const getAI = async () => {
    setAiLoad(true);
    try {
      const evList = events.map(e=>`${e.title} on ${e.date} (${e.type}, ${e.priority} priority)`).join("; ");
      const txt = await askClaude(
        `CS student. Upcoming events: ${evList}. Suggest: 1) hackathon preparation plan, 2) study schedule around exams, 3) 2 tech career events to look for this month. Emojis, actionable, under 180 words.`
      );
      setAi(txt);
    } catch {
      setAi("🚀 Hackathon prep: Form your team NOW, pick a problem domain, practice 60-second pitches\n📚 Exam strategy: Start DS/OS revision 10 days before — focus on past papers\n🔍 Look for: Google DSC events in Bangalore, GitHub Campus Expert workshops");
    }
    setAiLoad(false);
  };

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <h2 style={{margin:0,fontSize:26,fontWeight:800,color:T.text}}>📅 Calendar & Planning</h2>
          <p style={{margin:"4px 0 0",color:T.muted,fontSize:14}}>Events, deadlines & future opportunities</p>
        </div>
        <Btn color={ACCENT.calendar} onClick={()=>setModal(true)}>＋ Add Event</Btn>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1.4fr 1fr",gap:16}}>
        {/* Calendar */}
        <Card T={T}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <button onClick={()=>setMonth(new Date(yr,mo-1,1))} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:8,padding:"5px 12px",cursor:"pointer",color:T.text,fontFamily:"Outfit,sans-serif"}}>←</button>
            <span style={{fontSize:14,fontWeight:800,color:T.text}}>{moName}</span>
            <button onClick={()=>setMonth(new Date(yr,mo+1,1))} style={{background:"none",border:`1px solid ${T.border}`,borderRadius:8,padding:"5px 12px",cursor:"pointer",color:T.text,fontFamily:"Outfit,sans-serif"}}>→</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:2}}>
            {["Su","Mo","Tu","We","Th","Fr","Sa"].map(d=>(
              <div key={d} style={{textAlign:"center",fontSize:10,color:T.muted,fontWeight:700,padding:"5px 0"}}>{d}</div>
            ))}
            {Array.from({length:firstDay}).map((_,i)=><div key={`e${i}`}/>)}
            {Array.from({length:daysInMo},(_,i)=>i+1).map(day=>{
              const evs = eventsOn(day);
              const isTod = day===25&&mo===3;
              const isSel = selected===day;
              return (
                <div key={day} onClick={()=>setSel(selected===day?null:day)}
                  style={{padding:"5px 3px",borderRadius:8,cursor:"pointer",textAlign:"center",
                    background:isTod?ACCENT.calendar:isSel?`${ACCENT.calendar}20`:"transparent",
                    border:`1px solid ${isSel&&!isTod?ACCENT.calendar:"transparent"}`,transition:"all .15s"}}>
                  <div style={{fontSize:12,fontWeight:isTod?800:500,color:isTod?"#fff":T.text}}>{day}</div>
                  <div style={{display:"flex",justifyContent:"center",gap:2,marginTop:2}}>
                    {evs.slice(0,3).map(e=>(
                      <div key={e.id} style={{width:5,height:5,borderRadius:"50%",background:TYPE_CLR[e.type]||"#5E738A"}}/>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
          {/* Legend */}
          <div style={{display:"flex",flexWrap:"wrap",gap:"6px 14px",marginTop:14}}>
            {Object.entries(TYPE_CLR).map(([k,c])=>(
              <div key={k} style={{display:"flex",alignItems:"center",gap:4}}>
                <div style={{width:7,height:7,borderRadius:"50%",background:c}}/>
                <span style={{fontSize:10,color:T.muted,textTransform:"capitalize"}}>{k}</span>
              </div>
            ))}
          </div>
          {/* Selected day events */}
          {selected&&selEvents.length>0&&(
            <div style={{marginTop:14,padding:"12px 14px",background:T.panel,borderRadius:10,border:`1px solid ${T.border}`}}>
              <p style={{margin:"0 0 8px",fontSize:12,fontWeight:700,color:T.text}}>Events on {selected} {moName.split(" ")[0]}</p>
              {selEvents.map(e=>(
                <div key={e.id} style={{display:"flex",alignItems:"center",gap:8,padding:"6px 0",borderBottom:`1px solid ${T.border}`}}>
                  <div style={{width:7,height:7,borderRadius:"50%",background:TYPE_CLR[e.type],flexShrink:0}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:12,fontWeight:700,color:T.text}}>{e.title}</div>
                    <div style={{fontSize:10,color:T.muted}}>{e.time}</div>
                  </div>
                  <Badge color={PRIO_CLR[e.priority]}>{e.priority}</Badge>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Upcoming Events list */}
        <div style={{display:"flex",flexDirection:"column",gap:16}}>
          <Card T={T} style={{flex:1}}>
            <p style={{margin:"0 0 14px",fontWeight:800,fontSize:14,color:T.text}}>Upcoming Events</p>
            {upcoming.map(ev=>(
              <div key={ev.id} style={{padding:"10px 0",borderBottom:`1px solid ${T.border}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:6}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:13,fontWeight:700,color:T.text,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{ev.title}</div>
                    <div style={{fontSize:11,color:T.muted,marginTop:2}}>{ev.date} · {ev.time}</div>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",gap:3,alignItems:"flex-end",flexShrink:0}}>
                    <Badge color={TYPE_CLR[ev.type]||"#5E738A"}>{ev.type}</Badge>
                    <Badge color={PRIO_CLR[ev.priority]}>{ev.priority}</Badge>
                  </div>
                </div>
                {ev.desc&&<div style={{fontSize:11,color:T.muted,marginTop:4}}>{ev.desc}</div>}
                <button onClick={()=>setEvents(events.filter(e=>e.id!==ev.id))} style={{marginTop:6,background:"none",border:"none",cursor:"pointer",color:T.muted,fontSize:11,fontFamily:"Outfit,sans-serif"}}>Remove</button>
              </div>
            ))}
          </Card>
        </div>
      </div>

      {/* AI Event Strategist */}
      <Card T={T} accent={`${ACCENT.calendar}40`} style={{background:`${ACCENT.calendar}06`}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:ai?12:0}}>
          <span style={{fontWeight:800,fontSize:14,color:T.text}}>🤖 AI Event Strategist</span>
          <Btn color={ACCENT.calendar} onClick={getAI} style={{opacity:aiLoad?.7:1}}>
            {aiLoad?"Thinking...":"✦ Smart Suggestions"}
          </Btn>
        </div>
        {ai&&<div style={{fontSize:13,color:T.text,lineHeight:1.75,whiteSpace:"pre-line"}}>{ai}</div>}
        {!ai&&<p style={{margin:"8px 0 0",fontSize:12,color:T.muted}}>Get AI-powered suggestions for event prep, study scheduling & high-value opportunities.</p>}
      </Card>

      <Modal T={T} open={modal} onClose={()=>setModal(false)} title="📅 Add New Event">
        <div style={{display:"flex",flexDirection:"column",gap:13}}>
          {[{k:"title",l:"Event Title",p:"e.g., Hackathon - MLH"},{k:"date",l:"Date",p:"",tp:"date"},{k:"time",l:"Time",p:"",tp:"time"},{k:"desc",l:"Description",p:"What's this about?"}].map(({k,l,p,tp="text"})=>(
            <div key={k}>
              <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
              <Inp T={T} type={tp} placeholder={p} value={ne[k]} onChange={e=>setNe({...ne,[k]:e.target.value})}/>
            </div>
          ))}
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
            {[{k:"type",l:"Type",opts:TYPES},{k:"priority",l:"Priority",opts:["critical","high","medium","low"]}].map(({k,l,opts})=>(
              <div key={k}>
                <label style={{fontSize:12,color:T.muted,display:"block",marginBottom:5}}>{l}</label>
                <Sel T={T} value={ne[k]} onChange={e=>setNe({...ne,[k]:e.target.value})}>
                  {opts.map(o=><option key={o} value={o}>{o.charAt(0).toUpperCase()+o.slice(1)}</option>)}
                </Sel>
              </div>
            ))}
          </div>
          <Btn color={ACCENT.calendar} onClick={addEv} style={{justifyContent:"center",marginTop:6}}>Add Event</Btn>
        </div>
      </Modal>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────────── */
export default function LifeOS() {
  const [page,    setPage]    = useState("dashboard");
  const [isDark,  setIsDark]  = useState(true);

  // Shared state lifted for Dashboard cross-module view
  const [meals,    setMeals]    = useState(INIT_MEALS);
  const [txns,     setTxns]     = useState(INIT_TXN);
  const [subjects, setSubjects] = useState(INIT_SUBJECTS);
  const [exercises,setExercises]= useState(INIT_EXERCISES);
  const [events,   setEvents]   = useState(INIT_EVENTS);

  const T = isDark ? DK : LT;

  const NAV = [
    {id:"dashboard", icon:"🏠", label:"Dashboard"},
    {id:"diet",      icon:"🥗", label:"Diet",       color:ACCENT.diet},
    {id:"money",     icon:"💰", label:"Money",      color:ACCENT.money},
    {id:"study",     icon:"📚", label:"Study",      color:ACCENT.study},
    {id:"workout",   icon:"🏋️", label:"Workout",    color:ACCENT.workout},
    {id:"calendar",  icon:"📅", label:"Calendar",   color:ACCENT.calendar},
  ];
  const MOD_CLR = {dashboard:ACCENT.diet,...Object.fromEntries(NAV.filter(n=>n.color).map(n=>[n.id,n.color]))};

  return (
    <div style={{minHeight:"100vh",background:T.bg,fontFamily:"Outfit,sans-serif",display:"flex",color:T.text}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;height:4px;}
        ::-webkit-scrollbar-track{background:transparent;}
        ::-webkit-scrollbar-thumb{background:rgba(128,128,128,.2);border-radius:999px;}
        input::-webkit-outer-spin-button,input::-webkit-inner-spin-button{-webkit-appearance:none;}
        button{outline:none;}
        button:hover{opacity:.85!important;}
        input:focus,select:focus,textarea:focus{border-color:rgba(128,128,128,.4)!important;}
      `}</style>

      {/* ── Sidebar ── */}
      <aside style={{width:220,flexShrink:0,background:T.panel,borderRight:`1px solid ${T.border}`,display:"flex",flexDirection:"column",padding:"24px 12px",position:"sticky",top:0,height:"100vh",overflowY:"auto"}}>
        {/* Logo */}
        <div style={{padding:"0 8px",marginBottom:32}}>
          <div style={{fontSize:24,fontWeight:900,color:T.text,letterSpacing:"-0.5px"}}>
            Life<span style={{color:ACCENT.diet}}>OS</span>
          </div>
          <div style={{fontSize:10,color:T.muted,marginTop:2,fontWeight:500,letterSpacing:"0.5px",textTransform:"uppercase"}}>Personal Command Center</div>
        </div>

        {/* Nav */}
        <nav style={{display:"flex",flexDirection:"column",gap:3,flex:1}}>
          {NAV.map(({id,icon,label,color=ACCENT.diet})=>{
            const active = page===id;
            return (
              <div key={id} onClick={()=>setPage(id)} style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",borderRadius:11,cursor:"pointer",background:active?`${color}18`:"transparent",border:`1px solid ${active?color+"35":"transparent"}`,transition:"all .15s"}}>
                <span style={{fontSize:17,lineHeight:1}}>{icon}</span>
                <span style={{fontSize:13,fontWeight:active?800:500,color:active?color:T.muted}}>{label}</span>
                {active&&<div style={{marginLeft:"auto",width:6,height:6,borderRadius:"50%",background:color}}/>}
              </div>
            );
          })}
        </nav>

        {/* Bottom: theme toggle + user */}
        <div style={{borderTop:`1px solid ${T.border}`,paddingTop:14,marginTop:14,display:"flex",flexDirection:"column",gap:8}}>
          <div onClick={()=>setIsDark(!isDark)} style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,cursor:"pointer",border:`1px solid ${T.border}`}}>
            <span style={{fontSize:16}}>{isDark?"☀️":"🌙"}</span>
            <span style={{fontSize:12,color:T.muted}}>{isDark?"Light Mode":"Dark Mode"}</span>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:10,padding:"9px 12px",borderRadius:10,border:`1px solid ${T.border}`}}>
            <div style={{width:28,height:28,borderRadius:"50%",background:`${ACCENT.diet}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:800,color:ACCENT.diet}}>Y</div>
            <div>
              <div style={{fontSize:12,fontWeight:700,color:T.text}}>You</div>
              <div style={{fontSize:10,color:T.muted}}>CS Student</div>
            </div>
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <main style={{flex:1,overflowY:"auto",padding:28}}>
        {/* Top bar */}
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:24}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:32,height:32,borderRadius:10,background:`${MOD_CLR[page]}20`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:18}}>
              {NAV.find(n=>n.id===page)?.icon}
            </div>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:T.text,textTransform:"capitalize"}}>{page}</div>
              <div style={{fontSize:11,color:T.muted}}>April 25, 2026</div>
            </div>
          </div>
          {/* Module color indicator */}
          <div style={{display:"flex",gap:6}}>
            {NAV.filter(n=>n.color).map(n=>(
              <div key={n.id} onClick={()=>setPage(n.id)} title={n.label} style={{width:8,height:8,borderRadius:"50%",background:page===n.id?n.color:`${n.color}40`,cursor:"pointer",transition:"all .15s",transform:page===n.id?"scale(1.4)":"scale(1)"}}/>
            ))}
          </div>
        </div>

        {/* Module content */}
        <div style={{maxWidth:1120,margin:"0 auto"}}>
          {page==="dashboard" && <Dashboard T={T} onNav={setPage} meals={meals} transactions={txns} subjects={subjects} exercises={exercises} events={events}/>}
          {page==="diet"      && <DietModule     T={T}/>}
          {page==="money"     && <MoneyModule     T={T}/>}
          {page==="study"     && <StudyModule     T={T}/>}
          {page==="workout"   && <WorkoutModule   T={T}/>}
          {page==="calendar"  && <CalendarModule  T={T}/>}
        </div>
      </main>
    </div>
  );
}
