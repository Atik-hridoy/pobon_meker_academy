import {sampleCourses} from './courses.js';
export const initialCourses=sampleCourses.map(c=>({...c,status:'published',previewUrl:'',price:''}));
export const courseDesign={'Home appliances':'induction','Circuit repair':'power',Fundamentals:'basics'};
export const formatDate=value=>value?new Intl.DateTimeFormat('en-BD',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Dhaka'}).format(new Date(value)):'Schedule pending';
export const localDateToUTC=value=>new Date(value+':00+06:00').toISOString();
export const uuid=()=>crypto.randomUUID();
