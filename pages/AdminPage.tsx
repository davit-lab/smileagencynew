
import React, { useState, useContext, useCallback } from 'react';
import { LanguageContext } from '../App';
import { API } from '../api';

const AdminPage: React.FC = () => {
  const context = useContext(LanguageContext);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ user: '', pass: '' });
  const [activeTab, setActiveTab] = useState<'overview' | 'hero' | 'about' | 'services' | 'team' | 'pricing' | 'blog' | 'footer' | 'leads'>('overview');
  const [isSaving, setIsSaving] = useState(false);
  const [saveNote, setSaveNote] = useState<{ type: 'success' | 'error' | 'info', text: string } | null>(null);

  if (!context) return null;
  const { siteData, setSiteData, team, setTeam, blogPosts, setBlogPosts, leads, setLeads } = context;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.user === 'smile' && loginData.pass === 'smile2026') setIsLoggedIn(true);
    else alert('წვდომა უარყოფილია!');
  };

  const notify = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    setSaveNote({ text, type });
    setTimeout(() => setSaveNote(null), 4000);
  };

  const publishData = async () => {
    setIsSaving(true);
    try {
      const res = await Promise.all([
        API.updateContent(siteData),
        API.updateTeam(team),
        API.updateBlogPosts(blogPosts)
      ]);
      if (res.every(r => r.ok)) notify('მონაცემები წარმატებით აიტვირთა ღრუბელში!');
      else notify('ზოგიერთი მონაცემი ვერ დასინქრონირდა', 'error');
    } catch (e) { notify('კავშირის შეცდომა', 'error'); }
    finally { setIsSaving(false); }
  };

  const updateNested = useCallback((path: string, value: any) => {
    setSiteData((prev: any) => {
      const next = JSON.parse(JSON.stringify(prev));
      const keys = path.split('.');
      let current = next;
      for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) current[keys[i]] = {};
        current = current[keys[i]];
      }
      current[keys[keys.length - 1]] = value;
      return next;
    });
  }, [setSiteData]);

  if (!isLoggedIn) return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-8">
      <div className="bg-white p-12 md:p-16 rounded-[4rem] shadow-2xl w-full max-w-lg text-center">
        <img src="https://framerusercontent.com/images/0RLn6DL4qHZwAL47gzRU28dnWk.png" className="h-12 mx-auto mb-12" alt="Logo" />
        <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 text-gray-900">Supabase Console</h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <input type="text" className="w-full p-5 bg-gray-50 rounded-2xl font-bold outline-none" placeholder="Username" onChange={e => setLoginData({...loginData, user: e.target.value})} />
          <input type="password" className="w-full p-5 bg-gray-50 rounded-2xl font-bold outline-none" placeholder="Password" onChange={e => setLoginData({...loginData, pass: e.target.value})} />
          <button className="w-full py-6 bg-[#005a5a] text-white font-black rounded-2xl uppercase tracking-[0.2em] hover:bg-black transition-all">ავტორიზაცია</button>
        </form>
      </div>
    </div>
  );

  const InputPair = ({ label, path, isTextArea = false }: { label: string, path: string, isTextArea?: boolean }) => {
    const getVal = (lang: string) => {
      const keys = path.split('.');
      let cur = siteData[lang];
      for (const k of keys) { if (!cur || !cur[k]) return ""; cur = cur[k]; }
      return cur;
    };
    return (
      <div className="bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm space-y-4">
        <h4 className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em] ml-2">{label}</h4>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-[9px] font-black text-teal-600 uppercase tracking-widest ml-1">ქართული (KA)</label>
            {isTextArea ? <textarea value={getVal('ka')} onChange={e => updateNested(`ka.${path}`, e.target.value)} rows={4} className="w-full p-4 bg-gray-50 rounded-xl font-medium outline-none" /> : <input value={getVal('ka')} onChange={e => updateNested(`ka.${path}`, e.target.value)} className="w-full p-4 bg-gray-50 rounded-xl font-bold outline-none" />}
          </div>
          <div className="space-y-2">
            <label className="text-[9px] font-black text-orange-600 uppercase tracking-widest ml-1">ENGLISH (EN)</label>
            {isTextArea ? <textarea value={getVal('en')} onChange={e => updateNested(`en.${path}`, e.target.value)} rows={4} className="w-full p-4 bg-gray-50 rounded-xl font-medium outline-none" /> : <input value={getVal('en')} onChange={e => updateNested(`en.${path}`, e.target.value)} className="w-full p-4 bg-gray-50 rounded-xl font-bold outline-none" />}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex">
      <div className="w-80 bg-[#0c0c0c] flex flex-col fixed h-full z-[100] shadow-2xl">
        <div className="p-10 border-b border-white/5">
          <img src="https://framerusercontent.com/images/0RLn6DL4qHZwAL47gzRU28dnWk.png" className="h-8 brightness-0 invert" alt="Logo" />
        </div>
        <nav className="flex-1 p-6 space-y-1 overflow-y-auto hide-scrollbar">
          {['overview', 'hero', 'about', 'services', 'team', 'pricing', 'blog', 'footer', 'leads'].map(id => (
            <button key={id} onClick={() => setActiveTab(id as any)} className={`w-full flex items-center gap-5 p-5 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all ${activeTab === id ? 'bg-[#005a5a] text-white' : 'text-white/30 hover:text-white'}`}>
              {id.toUpperCase()}
            </button>
          ))}
        </nav>
        <div className="p-8 border-t border-white/5">
          <button onClick={publishData} disabled={isSaving} className="w-full py-5 bg-orange-500 text-white font-black rounded-2xl uppercase tracking-widest text-[10px] shadow-2xl hover:bg-orange-600 transition-all">
             {isSaving ? 'იტვირთება...' : '🚀 PUSH TO CLOUD'}
          </button>
        </div>
      </div>

      <div className="flex-1 ml-80 p-12 lg:p-24 min-h-screen">
        <div className="max-w-5xl mx-auto space-y-12">
          {saveNote && (
            <div className={`fixed top-10 right-10 p-6 rounded-2xl text-white font-black uppercase text-xs tracking-widest z-[2000] shadow-2xl animate-bounce ${saveNote.type === 'success' ? 'bg-[#005a5a]' : 'bg-red-500'}`}>
              {saveNote.text}
            </div>
          )}

          <h1 className="text-6xl font-black text-gray-900 uppercase tracking-tighter">{activeTab}</h1>

          {activeTab === 'overview' && (
            <div className="bg-white p-16 rounded-[4rem] shadow-sm border border-gray-100 text-center space-y-8">
              <h2 className="text-4xl font-black text-gray-900 uppercase">მოგესალმებით მართვის პანელში</h2>
              <p className="text-gray-500 font-medium max-w-xl mx-auto">აქედან შეგიძლიათ აკონტროლოთ საიტის თითოეული ტექსტი, სურათი და მონაცემი. ცვლილებების შემდეგ არ დაგავიწყდეთ <b>PUSH TO CLOUD</b> ღილაკზე დაჭერა.</p>
              <div className="grid grid-cols-3 gap-6 pt-10">
                <div className="p-8 bg-gray-50 rounded-3xl"><p className="text-4xl font-black text-[#005a5a]">{leads.length}</p><p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">ჯავშანი</p></div>
                <div className="p-8 bg-gray-50 rounded-3xl"><p className="text-4xl font-black text-[#005a5a]">{team.length}</p><p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">ექიმი</p></div>
                <div className="p-8 bg-gray-50 rounded-3xl"><p className="text-4xl font-black text-[#005a5a]">{blogPosts.length}</p><p className="text-[10px] font-black uppercase text-gray-400 tracking-widest">ბლოგი</p></div>
              </div>
            </div>
          )}

          {activeTab === 'hero' && (
            <div className="space-y-6">
              <InputPair label="მთავარი სათაური (Welcome)" path="hero.welcome" />
              <InputPair label="კლინიკის სახელი (Agency)" path="hero.agency" />
            </div>
          )}

          {activeTab === 'about' && (
            <div className="space-y-6">
              <h3 className="text-xl font-bold uppercase tracking-tight text-gray-400">მთავარი გვერდის სექცია</h3>
              <InputPair label="სათაური" path="aboutComp.title" />
              <InputPair label="აღწერა" path="aboutComp.desc" isTextArea />
              
              <h3 className="text-xl font-bold uppercase tracking-tight text-gray-400 pt-10">შესახებ გვერდი (Full Page)</h3>
              <InputPair label="Hero სათაური" path="aboutPage.heroTitle" />
              <InputPair label="Hero ქვესათაური" path="aboutPage.heroSub" />
              <InputPair label="ისტორიის სათაური" path="aboutPage.historyMain" />
              <InputPair label="ისტორიის ტექსტი" path="aboutPage.historyDesc" isTextArea />
            </div>
          )}

          {activeTab === 'services' && (
            <div className="space-y-6">
              <InputPair label="მთავარი გვერდის სათაური" path="servicesComp.title" />
              <InputPair label="სერვისების გვერდის სათაური" path="servicesPage.heroTitle" />
              <InputPair label="სერვისების გვერდის ქვესათაური" path="servicesPage.heroSub" />
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-10">
              <button onClick={() => setTeam([...team, { id: Date.now().toString(), name: {ka: 'ახალი ექიმი', en: 'New Doctor'}, role: {ka: '', en: ''}, image: '', bio: {ka: '', en: ''}, education: {ka: '', en: ''}, specialization: {ka: '', en: ''} }])} className="px-8 py-3 bg-black text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform">+ ახალი ექიმის დამატება</button>
              <div className="space-y-8">
                {team.map((m, idx) => (
                  <div key={m.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <input value={m.name.ka} onChange={e => { const nt = [...team]; nt[idx].name.ka = e.target.value; setTeam(nt); }} className="p-4 bg-gray-50 rounded-xl font-black outline-none" placeholder="სახელი KA" />
                      <input value={m.name.en} onChange={e => { const nt = [...team]; nt[idx].name.en = e.target.value; setTeam(nt); }} className="p-4 bg-gray-50 rounded-xl font-black outline-none" placeholder="Name EN" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <input value={m.role.ka} onChange={e => { const nt = [...team]; nt[idx].role.ka = e.target.value; setTeam(nt); }} className="p-4 bg-gray-50 rounded-xl font-bold outline-none text-gray-500" placeholder="პოზიცია KA" />
                      <input value={m.role.en} onChange={e => { const nt = [...team]; nt[idx].role.en = e.target.value; setTeam(nt); }} className="p-4 bg-gray-50 rounded-xl font-bold outline-none text-gray-500" placeholder="Role EN" />
                    </div>
                    <textarea value={m.bio?.ka} onChange={e => { const nt = [...team]; if(!nt[idx].bio) nt[idx].bio={ka:'',en:''}; nt[idx].bio.ka = e.target.value; setTeam(nt); }} className="w-full p-4 bg-gray-50 rounded-xl font-medium" placeholder="ბიოგრაფია (მოკლე მიმოხილვა) KA" rows={3} />
                    <div className="grid md:grid-cols-2 gap-4">
                       <textarea value={m.education?.ka} onChange={e => { const nt = [...team]; if(!nt[idx].education) nt[idx].education={ka:'',en:''}; nt[idx].education.ka = e.target.value; setTeam(nt); }} className="w-full p-4 bg-gray-50 rounded-xl font-medium" placeholder="განათლება KA" rows={3} />
                       <textarea value={m.specialization?.ka} onChange={e => { const nt = [...team]; if(!nt[idx].specialization) nt[idx].specialization={ka:'',en:''}; nt[idx].specialization.ka = e.target.value; setTeam(nt); }} className="w-full p-4 bg-gray-50 rounded-xl font-medium" placeholder="სპეციალიზაცია KA" rows={3} />
                    </div>
                    <input value={m.image} onChange={e => { const nt = [...team]; nt[idx].image = e.target.value; setTeam(nt); }} className="w-full p-4 bg-gray-50 rounded-xl font-mono text-xs text-gray-400" placeholder="სურათის URL (Framer Image Link)" />
                    <div className="flex justify-end">
                      <button onClick={() => setTeam(team.filter(x => x.id !== m.id))} className="text-red-400 font-bold text-[10px] uppercase hover:text-red-600">წაშლა</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <InputPair label="ფასების გვერდის სათაური" path="pricePage.heroTitle" />
              <InputPair label="ფასების გვერდის ქვესათაური" path="pricePage.heroSub" />
              <p className="text-xs text-gray-400 uppercase font-bold tracking-widest pt-6 text-center">კატეგორიები და ფასები იმართება i18n.ts ფაილიდან ამ ეტაპზე (დიდი მოცულობის გამო)</p>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-10">
              <button onClick={() => setBlogPosts([{ id: 'post-' + Date.now(), title: {ka: 'სათაური', en: 'Title'}, content: {ka: '', en: ''}, category: {ka: '', en: ''}, excerpt: {ka: '', en: ''}, image: '', date: new Date().toLocaleDateString('ka-GE') }, ...blogPosts])} className="px-8 py-3 bg-black text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-transform">+ ახალი ბლოგის დამატება</button>
              {blogPosts.map((p, idx) => (
                <div key={p.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-gray-100 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <input value={p.title.ka} onChange={e => { const np = [...blogPosts]; np[idx].title.ka = e.target.value; setBlogPosts(np); }} className="p-4 bg-gray-50 rounded-xl font-black outline-none" placeholder="ბლოგის სათაური KA" />
                    <input value={p.title.en} onChange={e => { const np = [...blogPosts]; np[idx].title.en = e.target.value; setBlogPosts(np); }} className="p-4 bg-gray-50 rounded-xl font-black outline-none" placeholder="Blog Title EN" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <textarea value={p.content.ka} onChange={e => { const np = [...blogPosts]; np[idx].content.ka = e.target.value; setBlogPosts(np); }} className="w-full p-4 bg-gray-50 rounded-xl font-medium outline-none" placeholder="სრული ტექსტი KA" rows={6} />
                    <textarea value={p.content.en} onChange={e => { const np = [...blogPosts]; np[idx].content.en = e.target.value; setBlogPosts(np); }} className="w-full p-4 bg-gray-50 rounded-xl font-medium outline-none" placeholder="Full Content EN" rows={6} />
                  </div>
                  <input value={p.image} onChange={e => { const np = [...blogPosts]; np[idx].image = e.target.value; setBlogPosts(np); }} className="w-full p-4 bg-gray-50 rounded-xl font-mono text-xs text-gray-400" placeholder="სურათის URL" />
                  <div className="flex justify-between items-center">
                    <input value={p.category.ka} onChange={e => { const np = [...blogPosts]; np[idx].category.ka = e.target.value; setBlogPosts(np); }} className="p-3 bg-gray-50 rounded-xl text-xs font-bold w-48" placeholder="კატეგორია" />
                    <button onClick={() => setBlogPosts(blogPosts.filter(x => x.id !== p.id))} className="text-red-400 font-bold text-[10px] uppercase hover:text-red-600">ბლოგის წაშლა</button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'footer' && (
             <div className="space-y-6">
                <InputPair label="ფუტერის აღწერა" path="footer.desc" isTextArea />
                <InputPair label="საავტორო უფლებები (Copyright)" path="footer.copy" />
             </div>
          )}

          {activeTab === 'leads' && (
            <div className="bg-white rounded-[3rem] shadow-sm overflow-hidden border border-gray-100">
               <table className="w-full text-left">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="p-8 text-[10px] font-black uppercase text-gray-400">პაციენტი</th>
                      <th className="p-8 text-[10px] font-black uppercase text-gray-400">მოთხოვნა</th>
                      <th className="p-8 text-[10px] font-black uppercase text-gray-400">ქმედება</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {leads.map(l => (
                      <tr key={l.id} className="hover:bg-gray-50 transition-colors">
                        <td className="p-8"><p className="font-black text-gray-900">{l.name}</p><p className="text-xs text-[#005a5a] font-bold">{l.phone}</p></td>
                        <td className="p-8"><p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Dr. {l.doctor}</p><p className="text-sm italic text-gray-600 mt-1">"{l.concern}"</p></td>
                        <td className="p-8"><button onClick={() => { if(confirm('დარწმუნებული ხართ?')) API.deleteLead(l.id).then(() => setLeads(leads.filter(x => x.id !== l.id))) }} className="text-red-400 font-bold text-[10px] uppercase hover:text-red-600 transition-colors">წაშლა</button></td>
                      </tr>
                    ))}
                    {leads.length === 0 && <tr><td colSpan={3} className="p-20 text-center text-gray-400 font-bold uppercase tracking-widest">ჯავშნები არ არის</td></tr>}
                  </tbody>
               </table>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AdminPage;
