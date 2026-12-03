import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{ot as t,st as n,w as r}from"./iframe-CylUjX0p.js";import{n as i,t as a}from"./TextBox-DpfFZOPQ.js";import{n as o,t as s}from"./Typography-ixIFP6t4.js";import{n as c,t as l}from"./Button-DYhNINqh.js";import{n as u,t as d}from"./Input-B8j8kShE.js";import{n as f,t as p}from"./Form-BqI92QNR.js";import{t as m}from"./Grid-MUhr5Zjg.js";import{t as h}from"./Grid-BM4hdIQY.js";var g,_,v;function y(){return(y=e((()=>{g=`_n23mFormSignUp_1j74x_2`,_=`_signUpWrapper_1j74x_3`,v={n23mFormSignUp:g,signUpWrapper:_}})))()}var b,x;function S(){return(S=e((()=>{l(),p(),h(),d(),a(),s(),y(),b=r(),x=({className:e,style:t,onSubmit:n,isPending:r,isError:a,isSuccess:s,errorMsg:l,successMsg:d,onNavigate:p,footerHeight:h=`100px`,linkMainPage:g,linkLogin:_,...y})=>{let x=e=>{p?p(e):window.location.href=e};return(0,b.jsx)(`div`,{className:[v.n23mFormSignUp,`n23mFormSignUp`,e].filter(Boolean).join(` `),...y,style:{...t},children:(0,b.jsx)(m,{layout:`flex`,flexWrap:`wrap`,justifyContent:`center`,alignItems:`center`,widthMax:`1400px`,minHeight:`calc(100dvb - ${h})`,children:(0,b.jsxs)(m,{layout:`container`,minHeight:0,widthMin:`min(450px, calc(100% - 40px))`,padding:`20px`,margin:`20px`,className:v.signUpWrapper,children:[g&&(0,b.jsx)(o,{desktopSize:20,mobileSize:20,fontWeight:500,variant:`link`,href:g.link,onClick:e=>{e.preventDefault(),x(g.link)},children:g.text}),(0,b.jsx)(i,{tag:`h3`,desktopSize:14,mobileSize:14,fontWeight:500,margin:`12px 0 18px`,children:`Create an account now!`}),(0,b.jsxs)(f,{onSubmit:n,isError:a,isPending:r,isSuccess:s,errorMsg:l,successMsg:d,children:[(0,b.jsx)(u,{validatorOptions:[{type:`empty`},{type:`email`}],label:`Email`,name:`email`,type:`text`,placeholder:`you@example.com`}),(0,b.jsx)(u,{label:`Password`,type:`password`,name:`pass`,validatorOptions:[{type:`empty`}],placeholder:`Enter your password`}),(0,b.jsxs)(m,{layout:`flex`,justifyContent:`space-between`,alignItems:`flex-start`,children:[(0,b.jsx)(c,{type:`submit`,disabled:r,variant:`primary`,children:(0,b.jsx)(i,{desktopSize:16,mobileSize:16,color:`inherit`,children:`Sign up`})}),_&&(0,b.jsx)(`div`,{children:(0,b.jsx)(o,{variant:`link`,href:_.link,desktopSize:12,mobileSize:12,onClick:e=>{e.preventDefault(),x(_.link)},children:_.text})})]})]})]})})})},x.displayName=`FormSignUp`})))()}function C(){return(C=e((()=>{S()})))()}var w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{t(),C(),w=r(),n(),{fn:T}=__STORYBOOK_MODULE_TEST__,E={title:`Form/FormSignUp`,component:x,parameters:{docs:{description:{component:`
An account sign-up form with email/password inputs, validation, submit handling, and optional navigation links for the home page and login.

\`\`\`tsx
import { FormSignUp } from 'najwer23morsels/lib/FormSignUp';
\`\`\`
      `}}},tags:[`autodocs`],args:{onSubmit:T(),onNavigate:T(),isError:!1,isPending:!1,isSuccess:!1,errorMsg:null,successMsg:null,footerHeight:`100px`,linkMainPage:{link:`/`,text:`Main Page`},linkLogin:{link:`/auth/login`,text:`login`}}},D={render:e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(x,{...e})})},O={args:{isPending:!0},render:e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(x,{...e})})},k={args:{isError:!0,errorMsg:`Email already in use`},render:e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(x,{...e})})},A={args:{isSuccess:!0,successMsg:`Account created successfully`},render:e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(x,{...e})})},j={args:{linkMainPage:void 0,linkLogin:void 0},render:e=>(0,w.jsx)(`div`,{children:(0,w.jsx)(x,{...e})})},M=[`Default`,`Pending`,`Error`,`Success`,`WithoutLinks`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <FormSignUp {...args} />
    </div>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true,
  },
  render: (args) => (
    <div>
      <FormSignUp {...args} />
    </div>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    isError: true,
    errorMsg: 'Email already in use',
  },
  render: (args) => (
    <div>
      <FormSignUp {...args} />
    </div>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    isSuccess: true,
    successMsg: 'Account created successfully',
  },
  render: (args) => (
    <div>
      <FormSignUp {...args} />
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    linkMainPage: undefined,
    linkLogin: undefined,
  },
  render: (args) => (
    <div>
      <FormSignUp {...args} />
    </div>
  ),
}`,...j.parameters?.docs?.source}}}})))()}N();export{D as Default,k as Error,O as Pending,A as Success,j as WithoutLinks,M as __namedExportsOrder,E as default};