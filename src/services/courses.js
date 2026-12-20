export const sampleCourses = [
 {id:'induction', title:'Induction cooker repair', bn:'ইন্ডাকশন কুকার রিপেয়ারিং', level:'Beginner', category:'Home appliances', lessons:15, design:'induction', description:'Understand the parts of an induction cooker, identify common faults and learn a systematic diagnostic approach.', topics:['Safety and tools','Circuit board overview','Component identification','Fault finding','Practical repair demonstration']},
 {id:'power', title:'Power supply troubleshooting', bn:'পাওয়ার সাপ্লাই ট্রাবলশুটিং', level:'Intermediate', category:'Circuit repair', lessons:12, design:'power', description:'Learn the fundamentals of power supply circuits and build a practical fault diagnosis workflow.', topics:['Power supply basics','Reading schematics','Component testing','Diagnostic workflow','Case studies']},
 {id:'fundamentals', title:'Electronics fundamentals', bn:'ইলেকট্রনিক্স বেসিক', level:'Beginner', category:'Fundamentals', lessons:10, design:'basics', description:'Start from scratch with electronic components, safe measuring techniques and simple circuit diagrams.', topics:['Electrical safety','Resistors and capacitors','Diodes and transistors','Multimeter basics','Circuit diagrams']},
];
export const categories = ['All courses','Home appliances','Circuit repair','Fundamentals'];
export async function getCourses() {
  // Switch to the Go catalogue endpoint after its response schema is ready.
  return sampleCourses;
}
