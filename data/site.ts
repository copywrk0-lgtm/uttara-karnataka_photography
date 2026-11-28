import type { GalleryItem, Story, NavItem } from '@/types/site'
export const nav:NavItem[]=[{label:'Stories',href:'#stories'},{label:'Portraits',href:'#editorial'},{label:'About',href:'#about'},{label:'Contact',href:'#contact'}]
export const editorial:GalleryItem[]=Array.from({length:9},(_,i)=>({src:`/media/editorial-${i+1}.jpg`,alt:'Uttara Karnataka Photography editorial portrait',label:`0${i+1} / 09`}))
export const couple:GalleryItem[]=Array.from({length:5},(_,i)=>({src:`/media/couple-${i+1}.jpg`,alt:'Wedding moment from Uttara Karnataka Photography'}))
export const stories:Story[]=[{slug:'yash-pavithra',title:'Yash × Pavithra',subtitle:'A timeless love story captured in Karnataka.',cover:'/media/couple-1.jpg',images:couple.map(x=>x.src),description:'Some stories are written with words. Ours is painted with love.',video:'/media/yash-pavithra.mp4'}]
