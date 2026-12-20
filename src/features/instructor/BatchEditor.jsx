import React,{useState} from 'react';
import {PageHeading} from '../portal/PortalUI.jsx';
import {localDateToUTC} from '../../services/portalData.js';
const dhakaInput=iso=>iso?new Date(new Date(iso).getTime()+6*3600000).toISOString().slice(0,16):'';
export default function BatchEditor({batch,academy:a}){
 const [form,setForm]=useState({title:'',courseId:a.courses[0]?.id||'',capacity:30,description:'',status:'draft',...batch,date:dhakaInput(batch?.date)});
 const field=(k,v)=>setForm(f=>({...f,[k]:v}));
 function submit(e){e.preventDefault();a.saveBatch({...form,capacity:Number(form.capacity),date:localDateToUTC(form.date),status:e.nativeEvent.submitter?.value||'draft'});location.hash='#/instructor/batches'}
 return <><PageHeading title={batch?'Edit live batch':'Schedule live batch'} description="Set a workshop schedule in Bangladesh time."/><form onSubmit={submit} className="portal-panel editor-form"><label>Batch title<input required value={form.title} onChange={e=>field('title',e.target.value)}/></label><label>Course<select required value={form.courseId} onChange={e=>field('courseId',e.target.value)}>{a.courses.map(c=><option value={c.id} key={c.id}>{c.title}</option>)}</select></label><div className="form-grid"><label>Start date and time (BD time)<input required type="datetime-local" value={form.date} onChange={e=>field('date',e.target.value)}/></label><label>Seat capacity<input required type="number" min="1" value={form.capacity} onChange={e=>field('capacity',e.target.value)}/></label></div><label>Description<textarea rows="4" value={form.description} onChange={e=>field('description',e.target.value)}/></label><div className="action-group"><button className="secondary-button" type="submit" value="draft">Save draft</button><button className="button" type="submit" value="published">Publish batch</button></div></form></>
}
