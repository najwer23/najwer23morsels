import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,ot as n,st as r,w as i}from"./iframe-CylUjX0p.js";import{n as a,t as o}from"./TextBox-DpfFZOPQ.js";import{n as s,t as c}from"./Typography-ixIFP6t4.js";import{n as l,t as u}from"./Button-DYhNINqh.js";import{n as d,t as f}from"./Input-B8j8kShE.js";import{n as p,t as m}from"./Form-BqI92QNR.js";import{t as h}from"./Grid-MUhr5Zjg.js";import{t as g}from"./Grid-BM4hdIQY.js";var _,v,y;function b(){return(b=e((()=>{_=`_n23mFormForgotPassOtp_fhpy7_2`,v=`_forogotPasswordOtpWrapper_fhpy7_3`,y={n23mFormForgotPassOtp:_,forogotPasswordOtpWrapper:v}})))()}var x,S,C;function w(){return(w=e((()=>{x=t(),u(),m(),g(),f(),o(),c(),b(),S=i(),C=({className:e,style:t,onSubmit:n,isPending:r,isError:i,isSuccess:o,errorMsg:c,successMsg:u,onNavigate:f,footerHeight:m=`100px`,linkMainPage:g,..._})=>{let v=(0,x.useRef)(null),b=(0,x.useRef)(null),C=(0,x.useRef)(!1),w=e=>{f?f(e):window.location.href=e};return(0,S.jsx)(`div`,{className:[y.n23mFormForgotPassOtp,`n23mFormForgotPassOtp`,e].filter(Boolean).join(` `),..._,style:{...t},children:(0,S.jsx)(h,{layout:`flex`,flexWrap:`wrap`,justifyContent:`center`,alignItems:`center`,widthMax:`1400px`,minHeight:`calc(100dvb - ${m})`,children:(0,S.jsxs)(h,{layout:`container`,minHeight:0,widthMin:`min(450px, calc(100% - 40px))`,padding:`20px`,margin:`20px`,className:y.forogotPasswordOtpWrapper,children:[g&&(0,S.jsx)(s,{desktopSize:20,mobileSize:20,fontWeight:500,variant:`link`,href:g.link,onClick:e=>{e.preventDefault(),w(g.link)},children:g.text}),(0,S.jsx)(a,{tag:`h3`,desktopSize:14,mobileSize:14,fontWeight:500,margin:`12px 0 18px`,children:`Change password`}),(0,S.jsxs)(p,{onSubmit:n,isError:i,isPending:r,isSuccess:o,errorMsg:c,successMsg:u,children:[(0,S.jsx)(d,{inputRef:v,label:`New password`,type:`password`,name:`pass`,validatorOptions:[{type:`empty`},{type:`equal`,options:{ref:b}}],placeholder:`Create a new password`,onBlur:()=>{C.current||v.current?.value&&b.current?.value&&(C.current=!0,b.current?.dispatchEvent(new FocusEvent(`focusout`,{bubbles:!0})),C.current=!1)}}),(0,S.jsx)(d,{inputRef:b,label:`Confirm new password`,type:`password`,name:`confirmPass`,validatorOptions:[{type:`empty`},{type:`equal`,options:{ref:v}}],placeholder:`Re-enter your new password`,onBlur:()=>{C.current||v.current?.value&&b.current?.value&&(C.current=!0,v.current?.dispatchEvent(new FocusEvent(`focusout`,{bubbles:!0})),C.current=!1)}}),(0,S.jsx)(l,{type:`submit`,disabled:r,variant:`primary`,children:(0,S.jsx)(a,{desktopSize:16,mobileSize:16,color:`inherit`,children:`Send`})})]})]})})})},C.displayName=`FormForgotPassOtp`})))()}function T(){return(T=e((()=>{w()})))()}var E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),T(),E=i(),r(),{fn:D}=__STORYBOOK_MODULE_TEST__,O={title:`Form/FormForgotPassOtp`,component:C,parameters:{docs:{description:{component:`
A new-password form used after OTP/email verification, with password + confirm-password inputs, matching validation, submit handling, and an optional home page link.

\`\`\`tsx
import { FormForgotPassOtp } from 'najwer23morsels/lib/FormForgotPassOtp';
\`\`\`
      `}}},tags:[`autodocs`],args:{onSubmit:D(),onNavigate:D(),isError:!1,isPending:!1,isSuccess:!1,errorMsg:null,successMsg:null,footerHeight:`100px`,linkMainPage:{link:`/`,text:`Main Page`}}},k={render:e=>(0,E.jsx)(`div`,{children:(0,E.jsx)(C,{...e})})},A={args:{isPending:!0},render:e=>(0,E.jsx)(`div`,{children:(0,E.jsx)(C,{...e})})},j={args:{isError:!0,errorMsg:`Passwords do not match`},render:e=>(0,E.jsx)(`div`,{children:(0,E.jsx)(C,{...e})})},M={args:{isSuccess:!0,successMsg:`Password changed successfully`},render:e=>(0,E.jsx)(`div`,{children:(0,E.jsx)(C,{...e})})},N={args:{linkMainPage:void 0},render:e=>(0,E.jsx)(`div`,{children:(0,E.jsx)(C,{...e})})},P=[`Default`,`Pending`,`Error`,`Success`,`WithoutLinks`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div>
      <FormForgotPassOtp {...args} />
    </div>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true,
  },
  render: (args) => (
    <div>
      <FormForgotPassOtp {...args} />
    </div>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    isError: true,
    errorMsg: 'Passwords do not match',
  },
  render: (args) => (
    <div>
      <FormForgotPassOtp {...args} />
    </div>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    isSuccess: true,
    successMsg: 'Password changed successfully',
  },
  render: (args) => (
    <div>
      <FormForgotPassOtp {...args} />
    </div>
  ),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    linkMainPage: undefined,
  },
  render: (args) => (
    <div>
      <FormForgotPassOtp {...args} />
    </div>
  ),
}`,...N.parameters?.docs?.source}}}})))()}F();export{k as Default,j as Error,A as Pending,M as Success,N as WithoutLinks,P as __namedExportsOrder,O as default};