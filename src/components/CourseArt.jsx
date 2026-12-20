import React from 'react';
const photos={induction:'/images/induction.webp',power:'/images/power.webp',basics:'/images/basics.webp'};
export default function CourseArt({design='basics'}){
 return <div className={'course-art '+design}><img src={photos[design]||photos.basics} alt="" loading="lazy"/></div>;
}
