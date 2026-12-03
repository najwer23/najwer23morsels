import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,w as n}from"./iframe-CylUjX0p.js";import{t as r}from"./getCssVariableStyle-DzF0x1SQ.js";import{n as i,t as a}from"./Typography-ixIFP6t4.js";import{n as o,t as ee}from"./Button-DYhNINqh.js";import{o as te,t as ne}from"./Icons-CuGUJeCA.js";import{t as s}from"./Grid-MUhr5Zjg.js";import{t as c}from"./Grid-BM4hdIQY.js";import{r as re,t as ie}from"./hooks-SQIp-3CE.js";import{n as ae,t as l}from"./NavigationTabs-BP0aUgPH.js";var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function oe(){return(oe=e((()=>{u=`_n23mNavigationDashboard_bk7wq_2`,d=`_dragging_bk7wq_10`,f=`_row_bk7wq_15`,p=`_sidebarContainer_bk7wq_16`,m=`_sticky_bk7wq_17`,h=`_rowOpen_bk7wq_35`,g=`_sidebarContainerOpen_bk7wq_50`,_=`_sidebarContainerClosed_bk7wq_54`,v=`_asideInner_bk7wq_93`,y=`_sidebarOpen_bk7wq_106`,b=`_sidebarClosed_bk7wq_110`,x=`_outlet_bk7wq_115`,S=`_outletContent_bk7wq_123`,C=`_toggleAnchor_bk7wq_128`,w=`_toggleOpen_bk7wq_136`,T=`_toggleClosed_bk7wq_144`,E=`_rowNoAside_bk7wq_149`,D=`_outletNoAside_bk7wq_154`,O={n23mNavigationDashboard:u,dragging:d,row:f,sidebarContainer:p,sticky:m,rowOpen:h,sidebarContainerOpen:g,sidebarContainerClosed:_,asideInner:v,sidebarOpen:y,sidebarClosed:b,outlet:x,outletContent:S,toggleAnchor:C,toggleOpen:w,toggleClosed:T,rowNoAside:E,outletNoAside:D}})))()}var k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{k=t(),ee(),c(),ie(),ne(),l(),oe(),A=n(),j=300,M=300,N=480,P=220,F=4,I=768,L=({children:e,className:t,style:n,menuTopLeftColumn:i=(0,A.jsx)(A.Fragment,{children:`menuTopLeftColumn`}),menuTopRightColumn:a=(0,A.jsx)(A.Fragment,{children:`menuTopRightColumn`}),menuMobile:ee=(0,A.jsx)(A.Fragment,{children:`menuMobile`}),outlet:ne=(0,A.jsx)(A.Fragment,{children:`outlet`}),aside:c=(0,A.jsx)(A.Fragment,{children:`aside`}),...ie})=>{let l=(0,k.useRef)(null),u=(0,k.useRef)(null),{width:d}=re(),f=c!=null&&c!==!1&&d>=I,[p,m]=(0,k.useState)(d>=I),[h,g]=(0,k.useState)(j),[_,v]=(0,k.useState)(!1),y=f&&p,b=(0,k.useRef)(null),x=(0,k.useRef)(j),S=(0,k.useRef)(!1),C=()=>{m(d<I?!1:e=>!e)},w=e=>{if(S.current=!1,e.button!==0||d<I)return;e.currentTarget.setPointerCapture(e.pointerId);let t=y?h:0;b.current={startX:e.clientX,startWidth:t,moved:!1,wasOpen:y},x.current=t},T=e=>{let t=b.current,n=l.current;if(!t||!n)return;let r=e.clientX-t.startX;if(!t.moved){if(Math.abs(r)<F)return;t.moved=!0,v(!0)}let i=Math.min(N,Math.max(0,t.startWidth+r));x.current=i,n.style.setProperty(`--navigationdashboard-sidebar-w`,`${i}px`),n.dataset.collapsing=i<P?`true`:`false`,!t.wasOpen&&i>0&&m(!0)},E=()=>{let e=b.current,t=l.current;if(b.current=null,!e?.moved||!t)return;S.current=!0,t.dataset.collapsing=`false`;let n=x.current;if(n<P)t.style.setProperty(`--navigationdashboard-sidebar-w`,`${h}px`),m(!1);else{let e=Math.min(N,Math.max(M,n));t.style.setProperty(`--navigationdashboard-sidebar-w`,`${e}px`),x.current=e,g(e),m(!0)}v(!1)},D=()=>{S.current?S.current=!1:C()};return(0,k.useLayoutEffect)(()=>{d<I&&m(!1)},[d]),(0,k.useLayoutEffect)(()=>{let e=l.current;e&&e.style.setProperty(`--navigationdashboard-sidebar-w`,`${h}px`)},[h]),(0,k.useLayoutEffect)(()=>{let e=l.current,t=u.current;if(!e||!t)return;let n=0,r=()=>{n=0;let r=Math.max(0,t.getBoundingClientRect().bottom);e.style.setProperty(`--navigationdashboard-h`,`${r}px`)},i=()=>{n||=requestAnimationFrame(r)};r(),window.addEventListener(`scroll`,i,{passive:!0}),window.addEventListener(`resize`,i),window.addEventListener(`pageshow`,i),window.visualViewport?.addEventListener(`resize`,i);let a=new ResizeObserver(i);return a.observe(t),()=>{window.removeEventListener(`scroll`,i),window.removeEventListener(`resize`,i),window.removeEventListener(`pageshow`,i),window.visualViewport?.removeEventListener(`resize`,i),a.disconnect(),cancelAnimationFrame(n)}},[]),(0,A.jsxs)(`div`,{ref:l,className:[O.n23mNavigationDashboard,`n23mNavigationDashboard`,_&&O.dragging,t].filter(Boolean).join(` `),...ie,style:{...r({"--navigationdashboard-sidebar-w":`${h}px`,"--navigationdashboard-sidebar-min":`${M}px`}),...n},children:[(0,A.jsx)(`div`,{ref:u,children:(0,A.jsx)(ae,{widthInnerContainer:`100%`,widthMainContainer:`100%`,menuOnlyTop:!0,menuTopLeftColumn:(0,A.jsxs)(s,{layout:`flex`,justifyContent:`flex-start`,gap:{col:`15px`,row:`0px`},alignItems:`center`,minHeight:`100%`,children:[f&&(0,A.jsx)(s,{layout:`flex`,justifyContent:`flex-start`,margin:0,children:(0,A.jsx)(o,{type:`button`,variant:`secondary`,onClick:C,height:`40px`,width:`40px`,padding:0,children:(0,A.jsx)(te,{open:p,width:20,height:20})})}),(0,A.jsx)(`div`,{children:i})]}),menuTopRightColumn:a,menuMobile:ee})}),(0,A.jsx)(s,{layout:`container`,padding:`0 20px 0 0`,widthMin:`100%`,children:(0,A.jsxs)(`div`,{className:[O.row,f?y&&O.rowOpen:O.rowNoAside].filter(Boolean).join(` `),children:[f&&(0,A.jsx)(`div`,{className:[O.sidebarContainer,y?O.sidebarContainerOpen:O.sidebarContainerClosed].join(` `),children:(0,A.jsx)(`div`,{className:[O.sticky,y?O.sidebarOpen:O.sidebarClosed].join(` `),children:(0,A.jsx)(`div`,{className:O.asideInner,children:c})})}),(0,A.jsxs)(`div`,{className:[O.outlet,!f&&O.outletNoAside].filter(Boolean).join(` `),children:[f&&(0,A.jsx)(`div`,{className:O.toggleAnchor,children:(0,A.jsx)(o,{type:`button`,variant:`secondary`,height:`60px`,width:`10px`,padding:0,onClick:D,onPointerDown:w,onPointerMove:T,onPointerUp:E,onPointerCancel:E,className:[y?O.toggleOpen:O.toggleClosed].join(` `),"aria-label":y?`Collapse sidebar`:`Expand sidebar`,"aria-expanded":y,children:(0,A.jsx)(`div`,{children:`|`})})}),(0,A.jsx)(`div`,{className:O.outletContent,children:ne})]})]})})]})},L.displayName=`NavigationDashboard`})))()}function se(){return(se=e((()=>{R()})))()}var z,ce,le,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,ue;function de(){return(de=e((()=>{c(),a(),se(),z=n(),ce={title:`Navigation/NavigationDashboard`,component:L,parameters:{layout:`fullscreen`,docs:{story:{inline:!1,iframeHeight:600},description:{component:`
A dashboard layout with a sticky, resizable, collapsible sidebar.

Drag the divider to resize the sidebar, or click it to toggle the sidebar.
Below 768px the sidebar is hidden and the header shows a floating menu button.

\`\`\`tsx
import { NavigationDashboard } from 'najwer23morsels/lib/NavigationDashboard';
\`\`\`
        `}}},tags:[`autodocs`],argTypes:{menuTopLeftColumn:{control:!1},menuTopRightColumn:{control:!1},menuMobile:{control:!1},outlet:{control:!1},aside:{control:!1}}},le=[`Overview`,`Analytics`,`Reports`,`Users`,`Settings`],B=({items:e=le})=>(0,z.jsx)(`nav`,{"aria-label":`Dashboard navigation`,style:{display:`flex`,flexDirection:`column`,gap:8},children:e.map((e,t)=>(0,z.jsx)(i,{variant:`link`,href:`#${e.toLowerCase().replace(/\s+/g,`-`)}`,desktopSize:16,mobileSize:16,style:{display:`block`,padding:`10px 12px`,borderRadius:6,background:t===0?`#e8edff`:`transparent`,color:t===0?`#263fa8`:`inherit`,textDecoration:`none`,whiteSpace:`nowrap`,overflow:`hidden`,textOverflow:`ellipsis`},children:e},e))}),V=[[`Total users`,`2,450`],[`Active sessions`,`186`],[`Reports`,`38`],[`Revenue`,`$12,480`],[`Conversion`,`3.4%`],[`Bounce rate`,`41%`],[`Avg. session`,`4m 12s`],[`Open tickets`,`17`]],H=({title:e=`Dashboard overview`,cards:t=V.length,minHeight:n=600})=>(0,z.jsxs)(`main`,{style:{minHeight:n,width:`100%`},children:[(0,z.jsx)(i,{variant:`heading`,tag:`h1`,desktopSize:32,mobileSize:28,style:{marginTop:0},children:e}),(0,z.jsx)(i,{variant:`body`,tag:`p`,desktopSize:16,mobileSize:16,children:`Drag the divider to resize the sidebar, or click it to collapse and reopen the sidebar.`}),(0,z.jsx)(`div`,{style:{display:`flex`,flexWrap:`wrap`,gap:16,marginTop:24},children:Array.from({length:t},(e,t)=>{let[n,r]=V[t%V.length];return(0,z.jsxs)(`section`,{style:{minWidth:200,flex:`1 1 200px`,padding:20,border:`1px solid #ddd`,borderRadius:8},children:[(0,z.jsx)(i,{variant:`body`,tag:`p`,desktopSize:14,mobileSize:14,color:`#666`,style:{margin:`0 0 8px`},children:n}),(0,z.jsx)(i,{variant:`heading`,tag:`p`,desktopSize:24,mobileSize:24,children:r})]},t)})})]}),U={menuTopLeftColumn:(0,z.jsx)(s,{layout:`flex`,justifyContent:`flex-start`,alignItems:`center`,minHeight:`100%`,children:(0,z.jsx)(i,{variant:`link`,href:`https://najwer23.github.io/hol/`,desktopSize:20,mobileSize:20,fontWeight:500,rel:`noreferrer`,target:`_blank`,children:`Link`})}),menuTopRightColumn:(0,z.jsx)(s,{layout:`flex`,justifyContent:`flex-end`,alignItems:`center`,minHeight:`100%`,children:(0,z.jsx)(i,{variant:`link`,href:`https://najwer23.github.io/hol/`,desktopSize:16,mobileSize:16,fontWeight:500,rel:`noreferrer`,target:`_blank`,children:`hola`})}),menuMobile:(0,z.jsx)(B,{}),outlet:(0,z.jsx)(H,{}),aside:(0,z.jsx)(B,{})},W={args:U},G={args:{...U,aside:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(i,{variant:`heading`,tag:`h3`,desktopSize:20,mobileSize:20,children:`Workspace`}),(0,z.jsx)(B,{}),(0,z.jsx)(`hr`,{style:{margin:`24px 0`}}),(0,z.jsx)(i,{variant:`caption`,tag:`p`,desktopSize:13,mobileSize:13,color:`#666`,children:`Workspace: Production`})]}),outlet:(0,z.jsx)(H,{title:`Analytics`})}},K={args:{...U,aside:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(i,{variant:`heading`,tag:`h3`,desktopSize:20,mobileSize:20,children:`Menu`}),(0,z.jsx)(i,{variant:`body`,tag:`p`,desktopSize:16,mobileSize:16,children:`Small sidebar content.`})]}),outlet:(0,z.jsx)(H,{title:`Minimal sidebar content`,cards:2,minHeight:300})}},q={args:{...U,aside:null,outlet:(0,z.jsx)(H,{title:`Empty sidebar`})}},J={args:{...U,aside:(0,z.jsxs)(`div`,{children:[(0,z.jsx)(i,{variant:`heading`,tag:`h3`,desktopSize:20,mobileSize:20,children:`Navigation`}),(0,z.jsx)(B,{items:Array.from({length:40},(e,t)=>`Section ${t+1}`)})]}),outlet:(0,z.jsx)(H,{title:`Scrollable sidebar`})},parameters:{docs:{description:{story:`The sidebar is taller than the viewport and scrolls on its own, without scrolling the page.`}}}},Y={args:{...U,outlet:(0,z.jsx)(H,{title:`Long page`,cards:80,minHeight:3e3})},parameters:{docs:{description:{story:`Scroll the page. The header scrolls away, the sidebar sticks and grows to full viewport height, and the divider stays centered on screen.`}}}},X={args:{...U,aside:(0,z.jsx)(B,{items:Array.from({length:40},(e,t)=>`Section ${t+1}`)}),outlet:(0,z.jsx)(H,{title:`Both scroll`,cards:80,minHeight:3e3})}},Z={args:U,globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{docs:{description:{story:`Below 768px the sidebar and divider are hidden and the floating Menu button opens the mobile menu.`}}}},Q={args:U,globals:{viewport:{value:`tablet`,isRotated:!1}}},$={args:{...U,outlet:(0,z.jsx)(H,{title:`Mobile long page`,cards:60,minHeight:3e3})},globals:{viewport:{value:`mobile1`,isRotated:!1}},parameters:{docs:{description:{story:`Scroll the page: the Menu button should stay fixed on screen.`}}}},ue=[`Default`,`CustomContent`,`MinimalSidebar`,`EmptySidebar`,`LongSidebar`,`LongPage`,`LongSidebarAndLongPage`,`Mobile`,`Tablet`,`MobileLongPage`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    aside: (
      <div>
        <Typography variant="heading" tag="h3" desktopSize={20} mobileSize={20}>
          Workspace
        </Typography>
        <NavigationLinks />
        <hr style={{ margin: '24px 0' }} />
        <Typography variant="caption" tag="p" desktopSize={13} mobileSize={13} color="#666">
          Workspace: Production
        </Typography>
      </div>
    ),
    outlet: <MainContent title="Analytics" />,
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    aside: (
      <div>
        <Typography variant="heading" tag="h3" desktopSize={20} mobileSize={20}>
          Menu
        </Typography>
        <Typography variant="body" tag="p" desktopSize={16} mobileSize={16}>
          Small sidebar content.
        </Typography>
      </div>
    ),
    outlet: <MainContent title="Minimal sidebar content" cards={2} minHeight={300} />,
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    aside: null,
    outlet: <MainContent title="Empty sidebar" />,
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    aside: (
      <div>
        <Typography variant="heading" tag="h3" desktopSize={20} mobileSize={20}>
          Navigation
        </Typography>
        <NavigationLinks items={Array.from({ length: 40 }, (_, i) => \`Section \${i + 1}\`)} />
      </div>
    ),
    outlet: <MainContent title="Scrollable sidebar" />,
  },
  parameters: {
    docs: {
      description: {
        story: 'The sidebar is taller than the viewport and scrolls on its own, without scrolling the page.',
      },
    },
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    outlet: <MainContent title="Long page" cards={80} minHeight={3000} />,
  },
  parameters: {
    docs: {
      description: {
        story:
          'Scroll the page. The header scrolls away, the sidebar sticks and grows to full viewport height, and the divider stays centered on screen.',
      },
    },
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    aside: <NavigationLinks items={Array.from({ length: 40 }, (_, i) => \`Section \${i + 1}\`)} />,
    outlet: <MainContent title="Both scroll" cards={80} minHeight={3000} />,
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: {
    docs: {
      description: {
        story: 'Below 768px the sidebar and divider are hidden and the floating Menu button opens the mobile menu.',
      },
    },
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: defaultArgs,
  globals: { viewport: { value: 'tablet', isRotated: false } },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    ...defaultArgs,
    outlet: <MainContent title="Mobile long page" cards={60} minHeight={3000} />,
  },
  globals: { viewport: { value: 'mobile1', isRotated: false } },
  parameters: {
    docs: {
      description: {
        story: 'Scroll the page: the Menu button should stay fixed on screen.',
      },
    },
  },
}`,...$.parameters?.docs?.source}}}})))()}de();export{G as CustomContent,W as Default,q as EmptySidebar,Y as LongPage,J as LongSidebar,X as LongSidebarAndLongPage,K as MinimalSidebar,Z as Mobile,$ as MobileLongPage,Q as Tablet,ue as __namedExportsOrder,ce as default};