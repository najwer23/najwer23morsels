import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,w as n}from"./iframe-CylUjX0p.js";import{t as r}from"./getCssVariableStyle-DzF0x1SQ.js";import{n as i,t as a}from"./TextBox-DpfFZOPQ.js";import{o,r as s,s as c,t as l}from"./hooks-SQIp-3CE.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{u=`_n23mPictureFigure_mqrqr_2`,d=`_n23mPicture_mqrqr_2`,f=`_border_mqrqr_11`,p=`_loaded_mqrqr_30`,m=`_cacheLoaded_mqrqr_35`,h={n23mPictureFigure:u,n23mPicture:d,border:f,loaded:p,cacheLoaded:m}})))()}var _,v,y;function b(){return(b=e((()=>{_=t(),l(),o(),a(),g(),v=n(),y=({children:e,className:t,style:n,draggable:a=!1,alt:o,src:l,srcDesktop:u,srcMobile:d,ar:f,arMobile:p,arDesktop:m,border:g=!1,borderColor:y=`black`,loading:b=`lazy`,srcset:x,sizes:S,maxHeight:C,maxHeightMobile:w,maxHeightDesktop:T,figcaption:E,figcaptionColor:D,...O})=>{let[k,A]=(0,_.useState)(!1),{width:j}=s(),M=u&&j>=768?u:d&&j<768?d:l||``,N=c(M,25);return(0,v.jsxs)(`figure`,{className:h.n23mPictureFigure,children:[(0,v.jsxs)(`picture`,{className:[`n23mPicture`,h.n23mPicture,g&&h.border,k&&!N&&h.loaded,N&&h.cacheLoaded,t].filter(Boolean).join(` `),...O,style:{...r({"--picture-bc":y,"--picture-mh":T||w?w&&j<767.98?w:T||w:C}),...n},children:[u&&(0,v.jsx)(`source`,{media:`(min-width: 768px)`,srcSet:u}),d&&(0,v.jsx)(`source`,{media:`(max-width: 767.98px)`,srcSet:d}),(0,v.jsx)(`img`,{sizes:S,srcSet:x,width:m||p?p&&j<767.98?p:m||p:f,height:1,src:M,alt:o,loading:b,onLoad:()=>A(!0),draggable:a})]}),E&&(0,v.jsx)(`figcaption`,{children:(0,v.jsx)(i,{tag:`p`,desktopSize:12,mobileSize:12,color:D,margin:`3px 0 3px 0`,children:E})})]})}})))()}function x(){return(x=e((()=>{b()})))()}var S,C,w,T,E,D;function O(){return(O=e((()=>{x(),S=n(),C={title:`Picture/Picture`,component:y,parameters:{layout:`centered`,docs:{description:{component:`
The Picture component renders an image with support for aspect ratio control and responsive content. It accepts a source URL, alternative text, and an aspect ratio to maintain consistent image dimensions. 

You can import the Picture component from the library and use it in your application as follows:
\`\`\`tsx
import { Picture } from 'najwer23morsels/lib/Picture';
\`\`\`
      `}}},tags:[`autodocs`]},w={args:{src:`https://picsum.photos/300/400`,alt:``,ar:.75},render:e=>(0,S.jsx)(`div`,{children:(0,S.jsx)(y,{...e,children:`hello world!`})})},T={args:{src:`https://picsum.photos/300/400`,alt:``,ar:.75,border:!0,loading:`eager`},render:e=>(0,S.jsx)(`div`,{style:{width:`300px`,height:`400px`},children:(0,S.jsx)(y,{...e,children:`hello world!`})})},E={args:{src:`https://picsum.photos/300/400`,alt:``,ar:.75,border:!0,loading:`eager`,figcaption:`what a view!`,figcaptionColor:`red`},render:e=>(0,S.jsx)(`div`,{style:{width:`300px`,height:`400px`},children:(0,S.jsx)(y,{...e,children:`hello world!`})})},D=[`Default`,`PictureBorder`,`PictureFigcaption`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    src: 'https://picsum.photos/300/400',
    alt: '',
    ar: 3 / 4,
  },
  render: (args) => (
    <div>
      <Picture {...args}>hello world!</Picture>
    </div>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    src: 'https://picsum.photos/300/400',
    alt: '',
    ar: 3 / 4,
    border: true,
    loading: 'eager',
  },
  render: (args) => (
    <div style={{ width: '300px', height: '400px' }}>
      <Picture {...args}>hello world!</Picture>
    </div>
  ),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    src: 'https://picsum.photos/300/400',
    alt: '',
    ar: 3 / 4,
    border: true,
    loading: 'eager',
    figcaption: 'what a view!',
    figcaptionColor: 'red',
  },
  render: (args) => (
    <div style={{ width: '300px', height: '400px' }}>
      <Picture {...args}>hello world!</Picture>
    </div>
  ),
}`,...E.parameters?.docs?.source}}}})))()}O();export{w as Default,T as PictureBorder,E as PictureFigcaption,D as __namedExportsOrder,C as default};