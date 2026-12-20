// @vitest-environment jsdom
import React,{act} from 'react';
import {createRoot} from 'react-dom/client';
import {beforeEach,afterEach,expect,test} from 'vitest';
import App from '../src/App.jsx';
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
let root,container;
beforeEach(async()=>{
 localStorage.clear(); location.hash='#/home';
 window.scrollTo=()=>{};
 container=document.createElement('div');document.body.append(container);
 root=createRoot(container);
 await act(async()=>root.render(<App/>));
});
afterEach(async()=>{await act(async()=>root.unmount());container.remove()});
async function route(path){await act(async()=>{location.hash='#/'+path;window.dispatchEvent(new HashChangeEvent('hashchange'))})}
async function click(text){const node=[...container.querySelectorAll('button')].find(n=>n.textContent.includes(text));expect(node).toBeTruthy();await act(async()=>node.click())}
test('course catalogue category filtering',async()=>{
 await route('courses');
 expect(container.querySelectorAll('.course-card')).toHaveLength(3);
 await click('Circuit repair');
 expect(container.querySelectorAll('.course-card')).toHaveLength(1);
 expect(container.textContent).toContain('Power supply troubleshooting');
});
test('demo enrollment persists in local storage and dashboard',async()=>{
 await route('course/induction');
 await click('Save demo enrollment');
 expect(JSON.parse(localStorage.getItem('pabon-demo-enrollments'))).toEqual(['induction']);
 await route('dashboard');
 expect(container.querySelectorAll('.course-card')).toHaveLength(1);
});
test('circuit board placement undo and clear',async()=>{
 await route('board');await click('Resistor');await click('Capacitor');
 expect(container.querySelectorAll('.board-part')).toHaveLength(2);
 await click('Undo');expect(container.querySelectorAll('.board-part')).toHaveLength(1);
 await click('Clear board');expect(container.querySelectorAll('.board-part')).toHaveLength(0);
});

function setField(label,value){
 const node=[...container.querySelectorAll('label')].find(n=>n.textContent.startsWith(label))?.querySelector('input,textarea,select');
 expect(node).toBeTruthy();
 const prototype=node instanceof HTMLTextAreaElement?HTMLTextAreaElement.prototype:node instanceof HTMLSelectElement?HTMLSelectElement.prototype:HTMLInputElement.prototype;
 Object.getOwnPropertyDescriptor(prototype,'value').set.call(node,value);
 node.dispatchEvent(new Event(node instanceof HTMLSelectElement?'change':'input',{bubbles:true}));
}
async function submit(text){
 const button=[...container.querySelectorAll('button[type=submit]')].find(b=>b.textContent===text);
 expect(button).toBeTruthy();
 await act(async()=>button.form.requestSubmit(button));
}
test('instructor creates draft and publishes it for students',async()=>{
 await route('instructor/courses/new');
 await act(async()=>{
  setField('English title','Test repair course');
  setField('Course description','Practice diagnostics.');
  setField('Curriculum topics','Safety\nDiagnostics');
 });
 await submit('Save draft');
 await route('instructor/courses');
 const row=[...container.querySelectorAll('.course-manage-row')].find(n=>n.textContent.includes('Test repair course'));
 expect(row).toBeTruthy();
 expect(row.textContent).toContain('Draft');
 await route('student/courses');
 expect(container.textContent).not.toContain('Test repair course');
 await route('instructor/courses');
 const draft=[...container.querySelectorAll('.course-manage-row')].find(n=>n.textContent.includes('Test repair course'));
 await act(async()=>[...draft.querySelectorAll('button')].find(b=>b.textContent==='Publish').click());
 await route('student/courses');
 expect(container.textContent).toContain('Test repair course');
});
test('instructor publishes batch and student reserves a seat',async()=>{
 await route('instructor/batches/new');
 await act(async()=>{setField('Batch title','Live workshop test');setField('Start date and time','2027-01-10T19:00');});
 await submit('Publish batch');
 await route('student/live');
 expect(container.textContent).toContain('Live workshop test');
 await click('Reserve demo seat');
 expect(container.textContent).toContain('Demo seat reserved');
 await route('instructor/students');
 expect(container.textContent).toContain('Local demo student');
});
test('student can review an enrolled course topic',async()=>{
 await route('course/induction');await click('Save demo enrollment');
 await route('student/learn/induction');await click('Mark topic reviewed');
 expect(container.textContent).toContain('Undo reviewed status');
 expect(JSON.parse(localStorage.getItem('pabon-lessons-v3'))).toContain('induction:0');
});
