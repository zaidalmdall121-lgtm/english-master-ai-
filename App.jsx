import React, { useEffect, useMemo, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { BookOpen, GraduationCap, Trophy, Flame, Lock, CheckCircle2, Play, LogOut, Sparkles, Menu, X, ChevronLeft, Clock3, Target, Headphones, Mic2, Languages, Brain, Star } from 'lucide-react';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

const lessons = [
  { id: 1, level:'A1', title:'التعارف والتحية', en:'Greetings & Introductions', time:'30 دقيقة', description:'تعلم التحية والتعريف بنفسك والسؤال عن الاسم والحال.', words:[['Hello','مرحباً'],['Good morning','صباح الخير'],['My name is…','اسمي…'],['Nice to meet you','سعيد بلقائك'],['How are you?','كيف حالك؟']], grammar:'نستخدم My name is للتعريف بالاسم. مثال: My name is Ali. ونستخدم How are you? للسؤال عن الحال.', quiz:[['What does “Hello” mean?',['وداعاً','مرحباً','شكراً'],1],['اختر الترجمة الصحيحة: My name is Sara',['اسمي سارة','أين سارة؟','أنا بخير'],0],['What is a reply to “How are you?”',['I am fine','Good night','See you'],0],['“Good morning” تقال في…',['المساء','الصباح','منتصف الليل'],1],['ترجم: Nice to meet you',['إلى اللقاء','سعيد بلقائك','تصبح على خير'],1],['اختر الجملة الصحيحة',['Name my is Ali','My name is Ali','Is Ali my'],1],['What does “Thank you” mean?',['من فضلك','عفواً','شكراً'],2],['أكمل: ___ name is Omar',['Me','My','I'],1],['“Goodbye” تعني…',['مرحباً','وداعاً','صباح الخير'],1],['أي سؤال تسأل به عن اسم شخص؟',['What is your name?','How old is your?','Where name?'],0]] },
  { id: 2, level:'A1', title:'الضمائر الشخصية', en:'Personal Pronouns', time:'30 دقيقة', description:'تعرف على I وYou وHe وShe وبقية الضمائر.', words:[['I','أنا'],['You','أنتَ / أنتِ'],['He','هو'],['She','هي'],['We','نحن'],['They','هم']], grammar:'الضمير يحل محل الاسم. نستخدم He للذكر وShe للأنثى وIt لغير العاقل غالباً.', quiz:[['ضمير “أنا” هو…',['You','I','We'],1],['نستخدم He للإشارة إلى…',['أنثى','ذكر','جمع'],1],['She تعني…',['هي','هو','نحن'],0],['We تعني…',['هم','أنت','نحن'],2],['They تعني…',['هم','أنا','هي'],0],['ضمير المخاطب هو…',['You','He','It'],0],['أي ضمير يناسب “Mona”؟',['He','She','They'],1],['أي ضمير يناسب “Ali and Omar”؟',['It','They','She'],1],['It يستخدم غالباً ل…',['الأشياء','أنا','أنت'],0],['اختر الجملة الصحيحة',['She are happy','She is happy','She am happy'],1]] },
  { id: 3, level:'A1', title:'فعل To Be', en:'Am / Is / Are', time:'30 دقيقة', description:'تعلم أساسيات am وis وare وتكوين الجمل.', words:[['am','أكون'],['is','يكون'],['are','يكونون / تكون'],['happy','سعيد'],['student','طالب']], grammar:'I am، He/She/It is، You/We/They are. مثال: I am a student. / They are happy.', quiz:[['I ___ a student.',['is','am','are'],1],['She ___ happy.',['am','is','are'],1],['They ___ friends.',['is','are','am'],1],['You ___ kind.',['are','is','am'],0],['He ___ my brother.',['are','am','is'],2],['We ___ ready.',['is','are','am'],1],['اختر الصحيح',['I is Ali','I am Ali','I are Ali'],1],['It ___ a book.',['are','is','am'],1],['Mona and Sara ___ sisters.',['is','am','are'],2],['النفي من I am happy هو…',['I am not happy','I not am happy','I are not happy'],0]] },
  { id: 4, level:'A1', title:'الأرقام والأيام', en:'Numbers & Days', time:'30 دقيقة', description:'الأرقام الأساسية وأيام الأسبوع باللغة الإنجليزية.', words:[['One','واحد'],['Two','اثنان'],['Ten','عشرة'],['Monday','الاثنين'],['Friday','الجمعة'],['Sunday','الأحد']], grammar:'أيام الأسبوع تبدأ بحرف كبير: Monday, Tuesday… وكلمة Today تعني اليوم وTomorrow تعني غداً.', quiz:[['Five تعني…',['أربعة','خمسة','ستة'],1],['Monday هو…',['الأحد','الثلاثاء','الاثنين'],2],['Ten تعني…',['عشرة','اثنان','ثمانية'],0],['Friday هو…',['الجمعة','الخميس','السبت'],0],['Sunday هو…',['الاثنين','الأحد','الأربعاء'],1],['Three تعني…',['ثلاثة','ثلاثون','اثنان'],0],['Tomorrow تعني…',['أمس','اليوم','غداً'],2],['بعد Monday يأتي…',['Sunday','Tuesday','Friday'],1],['Seven تعني…',['سبعة','ستة','تسعة'],0],['Today تعني…',['غداً','اليوم','أمس'],1]] },
  { id: 5, level:'A1', title:'الوقت والروتين اليومي', en:'Time & Daily Routine', time:'30 دقيقة', description:'كيف تسأل عن الوقت وتصف يومك وأنشطتك اليومية.', words:[['What time?','أي وقت؟'],['Wake up','أستيقظ'],['Study','أدرس'],['Work','أعمل'],['Sleep','أنام'],['Every day','كل يوم']], grammar:'نستخدم I wake up at 7 o’clock. للتعبير عن وقت الاستيقاظ. ونستخدم Every day للروتين المتكرر.', quiz:[['Wake up تعني…',['أنام','أستيقظ','أدرس'],1],['What time? تعني…',['أي وقت؟','أين؟','لماذا؟'],0],['I ___ English.',['study','studies','studying'],0],['Sleep تعني…',['أعمل','آكل','أنام'],2],['Every day تعني…',['كل يوم','كل أسبوع','غداً'],0],['أكمل: I wake up ___ 7.',['on','at','in'],1],['Work تعني…',['ألعب','أعمل','أقرأ'],1],['كيف تقول الساعة السابعة؟',['Seven o’clock','Seven day','Seven time'],0],['اختر الجملة الصحيحة',['I study every day','I studies every day','I studying every day'],0],['Daily routine تعني…',['العطلة','الروتين اليومي','وقت النوم'],1]] }
];

function App(){
  const [session,setSession]=useState(null);
  const [loading,setLoading]=useState(true);
  const [progress,setProgress]=useState({});
  const [active,setActive]=useState(1);
  const [view,setView]=useState('home');
  const [answers,setAnswers]=useState({});
  const [result,setResult]=useState(null);
  const [notice,setNotice]=useState('');
  const [menu,setMenu]=useState(false);
  const [demo,setDemo]=useState(false);

  useEffect(()=>{
    if(!supabase){setLoading(false);return;}
    supabase.auth.getSession().then(({data})=>{setSession(data.session);setLoading(false);});
    const {data:{subscription}}=supabase.auth.onAuthStateChange((_event,s)=>{setSession(s);});
    return ()=>subscription.unsubscribe();
  },[]);

  useEffect(()=>{
    if(!session?.user)return;
    loadProgress();
  },[session?.user?.id]);

  async function loadProgress(){
    const {data,error}=await supabase.from('lesson_progress').select('lesson_id,score,passed').eq('user_id',session.user.id);
    if(!error){const p={};(data||[]).forEach(x=>p[x.lesson_id]={score:x.score,passed:x.passed});setProgress(p);}
  }
  async function signIn(){
    if(!supabase){setNotice('الموقع يحتاج إعداد Supabase أولاً. راجع ملف README.');return;}
    const {error}=await supabase.auth.signInWithOAuth({provider:'google',options:{redirectTo:window.location.origin}});
    if(error)setNotice(error.message);
  }
  async function signOut(){if(supabase)await supabase.auth.signOut();setSession(null);setProgress({});setView('home');}
  const user=session?.user;
  const completed=Object.values(progress).filter(x=>x.passed).length;
  const activeLesson=lessons.find(x=>x.id===active)||lessons[0];
  const unlocked=(id)=>id===1 || !!progress[id-1]?.passed;
  const startLesson=(id)=>{setActive(id);setAnswers({});setResult(null);setView('lesson');setMenu(false);};
  const submitQuiz=async()=>{
    const score=Math.round((activeLesson.quiz.reduce((n,q,i)=>n+(Number(answers[i])===q[2]?1:0),0)/10)*100);
    const passed=score>=80;
    setResult({score,passed});
    if(passed){
      const next={...progress,[activeLesson.id]:{score,passed:true}};setProgress(next);
      if(user&&supabase){const {error}=await supabase.from('lesson_progress').upsert({user_id:user.id,lesson_id:activeLesson.id,score,passed:true},{onConflict:'user_id,lesson_id'});if(error)setNotice('تم النجاح، لكن تعذر حفظ التقدم: '+error.message);}
    } else if(user&&supabase){
      await supabase.from('lesson_progress').upsert({user_id:user.id,lesson_id:activeLesson.id,score,passed:false},{onConflict:'user_id,lesson_id'});
    }
  };
  if(loading)return <div className="loading">جاري تجهيز عالمك الإنجليزي…</div>;

  if(!user && !demo)return <main className="auth-page"><div className="auth-glow one"/><div className="auth-glow two"/><section className="auth-card"><div className="brand-mark"><GraduationCap size={30}/></div><div className="eyebrow"><Sparkles size={14}/> YOUR ENGLISH JOURNEY STARTS HERE</div><h1>English Master <span>AI</span></h1><p className="auth-lead">من أول كلمة… إلى طلاقة تثق بيها.</p><div className="auth-points"><div><CheckCircle2/> مسار تعليمي من A1 إلى C2</div><div><CheckCircle2/> اختبارات ودرجات محفوظة بحسابك</div><div><CheckCircle2/> تقدمك يبقى وياك بكل مرة تدخل</div></div><button className="google-btn" onClick={signIn}><GoogleIcon/> تسجيل الدخول باستخدام Google</button><div className="secure-note"><Lock size={13}/> تسجيل آمن عبر Google</div>{!supabase&&<div className="setup-hint">هذه نسخة الموقع الأولية. فعّل إعدادات Supabase وGoogle OAuth حتى يعمل الدخول.</div>}<button className="demo-link" onClick={()=>setDemo(true)}>استعراض تجريبي بدون تسجيل دخول</button><div className="auth-footer">تعلم كل يوم، وتقدم خطوة كل يوم.</div></section></main>;

  return <div className="app-shell"><aside className={`sidebar ${menu?'show':''}`}><div className="side-brand"><div className="brand-mark small"><GraduationCap/></div><div><b>English Master <span>AI</span></b><small>LEARN • PRACTICE • MASTER</small></div><button className="close-menu" onClick={()=>setMenu(false)}><X/></button></div><div className="profile-mini"><div className="avatar">{user?.user_metadata?.avatar_url?<img src={user.user_metadata.avatar_url}/>:<span>{(user?.email||'G')[0].toUpperCase()}</span>}</div><div><b>{user?.user_metadata?.full_name||'متعلم الإنجليزية'}</b><small>{user?.email||'وضع تجريبي'}</small></div></div><nav><button className={view==='home'?'active':''} onClick={()=>{setView('home');setMenu(false)}}><BookOpen/> لوحة التعلم</button><button onClick={()=>{setView('home');setMenu(false)}}><GraduationCap/> المسار الدراسي</button><button onClick={()=>{setNotice('قريباً: قسم المحادثة والاستماع بالذكاء الاصطناعي.');setMenu(false)}}><Mic2/> المحادثة والنطق <em>قريباً</em></button><button onClick={()=>{setNotice('قريباً: تمارين الاستماع التفاعلية.');setMenu(false)}}><Headphones/> الاستماع <em>قريباً</em></button></nav><div className="side-bottom"><div className="daily-card"><Flame/><b>استمر يومياً</b><p>30 دقيقة كل يوم تصنع فرقاً كبيراً.</p></div><button className="logout" onClick={()=>{if(demo){setDemo(false);setView('home')}else signOut()}}><LogOut/> {demo?'إنهاء الاستعراض':'تسجيل الخروج'}</button></div></aside>
  <main className="main-area"><header className="topbar"><button className="menu-btn" onClick={()=>setMenu(true)}><Menu/></button><div className="crumb">مساحة التعلم <ChevronLeft size={15}/> <b>{view==='lesson'?'المحاضرة':'الرئيسية'}</b></div><div className="top-actions"><span className="level-chip">مستواك الحالي: A1</span><div className="top-avatar">{user?.user_metadata?.avatar_url?<img src={user.user_metadata.avatar_url}/>:<span>{(user?.email||'G')[0].toUpperCase()}</span>}</div></div></header>
  {notice&&<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
  {view==='home'?<div className="content"><div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> READY TO LEVEL UP?</div><h1>أهلاً بيك في رحلتك <span>للإنجليزية</span></h1><p>تعلم بخطوات واضحة، اختبر نفسك، وشوف تطورك يوم بعد يوم.</p></div><div className="welcome-art"><div className="orbit"><span>EN</span><b>ABC</b><i>✦</i></div></div></div>
  <div className="stats-grid"><div className="stat-card"><div className="stat-icon purple"><BookOpen/></div><div><small>المحاضرات المكتملة</small><strong>{completed}<small> / 5</small></strong></div></div><div className="stat-card"><div className="stat-icon orange"><Flame/></div><div><small>الالتزام اليومي</small><strong>30 <small>دقيقة</small></strong></div></div><div className="stat-card"><div className="stat-icon green"><Trophy/></div><div><small>مستواك الحالي</small><strong>A1</strong></div></div><div className="stat-card"><div className="stat-icon blue"><Target/></div><div><small>نسبة الإنجاز</small><strong>{Math.round(completed/5*100)}<small>%</small></strong></div></div></div>
  <section className="section-head"><div><div className="eyebrow">YOUR LEARNING PATH</div><h2>مسارك التعليمي <span className="muted">/ المستوى A1</span></h2><p>اجتز اختبار كل محاضرة بدرجة 80% حتى تفتح المحاضرة التالية.</p></div><div className="progress-ring"><strong>{Math.round(completed/5*100)}%</strong><small>مكتمل</small></div></section>
  <div className="lesson-list">{lessons.map((l)=>{const done=!!progress[l.id]?.passed;const open=unlocked(l.id);return <article className={`lesson-card ${!open?'locked':''}`} key={l.id}><div className={`lesson-number ${done?'done':''}`}>{done?<CheckCircle2/>:open?String(l.id).padStart(2,'0'):<Lock/>}</div><div className="lesson-info"><div className="lesson-meta"><span>{l.level} • المحاضرة {l.id}</span><span><Clock3 size={13}/> {l.time}</span></div><h3>{l.title}</h3><p>{l.description}</p></div><div className="lesson-action">{done?<span className="passed"><CheckCircle2 size={15}/> ناجح • {progress[l.id].score}%</span>:open?<button onClick={()=>startLesson(l.id)}>{progress[l.id]?'إعادة الاختبار':'ابدأ التعلم'} <ChevronLeft size={16}/></button>:<span className="locked-label"><Lock size={14}/> مقفلة</span>}</div></article>})}</div>
  <div className="next-banner"><div className="banner-icon"><Brain/></div><div><b>خطوة صغيرة كل يوم، نتيجة كبيرة بالمستقبل</b><p>بعد كل 5 محاضرات سيكون عندك امتحان تجميعي لتثبيت المعلومات.</p></div><Star className="banner-star"/></div></div>
  :<div className="content lesson-view"><button className="back-link" onClick={()=>setView('home')}>→ العودة للمسار</button><div className="lesson-hero"><div><div className="eyebrow">{activeLesson.level} • LESSON {activeLesson.id}</div><h1>{activeLesson.title}</h1><p>{activeLesson.en} — {activeLesson.description}</p></div><div className="lesson-hero-icon"><Languages/></div></div>
  <div className="lesson-columns"><section className="lesson-panel"><div className="panel-title"><BookOpen/><h3>المفردات الأساسية</h3></div><div className="word-grid">{activeLesson.words.map(([en,ar])=><div className="word" key={en}><b>{en}</b><span>{ar}</span></div>)}</div><div className="grammar-box"><div className="panel-title"><Brain/><h3>قاعدة الدرس</h3></div><p>{activeLesson.grammar}</p></div></section><section className="lesson-panel quiz-panel"><div className="quiz-heading"><div className="panel-title"><Target/><h3>اختبر فهمك</h3></div><span>10 أسئلة • 100 درجة</span></div><p className="quiz-intro">جاوب عن الأسئلة كلها. تحتاج 80 درجة للنجاح وفتح المحاضرة التالية.</p>{activeLesson.quiz.map((q,i)=><div className="question" key={i}><b>{i+1}. {q[0]}</b><div className="choices">{q[1].map((choice,j)=><label className={answers[i]===j?'selected':''} key={j}><input type="radio" name={`q${i}`} checked={answers[i]===j} onChange={()=>setAnswers(a=>({...a,[i]:j}))}/><span>{choice}</span></label>)}</div>{result&&!result.passed&&<div className="answer-hint">الإجابة الصحيحة: {q[1][q[2]]}</div>}</div>)}{!result?<button className="submit-btn" disabled={Object.keys(answers).length!==10} onClick={submitQuiz}>تسليم الاختبار <ChevronLeft/></button>:<div className={`result-box ${result.passed?'success':'fail'}`}><div className="result-score">{result.score}%</div><div><b>{result.passed?'ممتاز! اجتزت الاختبار 🎉':'تحتاج مراجعة بسيطة'}</b><p>{result.passed?'تم فتح المحاضرة التالية وحفظ تقدمك.':'راجع الإجابات الصحيحة وحاول مرة ثانية. النجاح يبدأ من 80%.'}</p><button onClick={()=>{if(result.passed){setView('home')}else{setAnswers({});setResult(null)}}}>{result.passed?'العودة للمسار':'إعادة الاختبار'}</button></div></div>}</section></div></div>}
  <footer className="footer">English Master AI <span>•</span> تعلم بثقة، وتكلم بطلاقة.</footer></main></div>
}

function GoogleIcon(){return <svg viewBox="0 0 48 48" width="21" height="21" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.76 7.18l7.73 6C44.42 37.98 46.98 31.9 46.98 24.55z"/><path fill="#FBBC05" d="M10.53 28.59a14.5 14.5 0 0 1 0-9.18l-7.98-6.19a24 24 0 0 0 0 21.56l7.98-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>}
export default App;
