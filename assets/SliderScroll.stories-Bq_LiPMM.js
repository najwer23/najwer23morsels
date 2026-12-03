import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,w as n}from"./iframe-CylUjX0p.js";import{t as r}from"./getCssVariableStyle-DzF0x1SQ.js";import{n as i,t as a}from"./TextBox-DpfFZOPQ.js";import{n as o,t as s}from"./Button-DYhNINqh.js";import{c,t as l,u}from"./Icons-CuGUJeCA.js";import{r as d,t as f}from"./hooks-SQIp-3CE.js";var p,m,h,g,_,v;function y(){return(y=e((()=>{p=`_n23mSliderScrollWrapper_1rpr3_2`,m=`_n23mSliderScrollTrack_1rpr3_7`,h=`_dragging_1rpr3_32`,g=`_n23mSliderScrollControls_1rpr3_38`,_=`_n23mSliderScrollControlsButtons_1rpr3_46`,v={n23mSliderScrollWrapper:p,n23mSliderScrollTrack:m,dragging:h,n23mSliderScrollControls:g,n23mSliderScrollControlsButtons:_}})))()}var b,x,S;function C(){return(C=e((()=>{b=t(),s(),f(),l(),y(),x=n(),S=({children:e,className:t,gap:n=`5px`,isCircular:i=!1,autoPlay:a=!1,autoPlaySpeed:s=.5,style:l})=>{let f={carousel:(0,b.useRef)(null),isSliding:(0,b.useRef)(!1),animationFrameId:(0,b.useRef)(null),isHovered:(0,b.useRef)(!1),hasInitialized:(0,b.useRef)(!1),updateControls:(0,b.useRef)(()=>{}),drag:(0,b.useRef)({isDown:!1,startX:0,scrollLeft:0,isMove:!1,isDragging:!1}),childRefs:(0,b.useRef)([])},[p,m]=(0,b.useState)(!1),[h,g]=(0,b.useState)(!1),[_,y]=(0,b.useState)(!1),S=b.Children.toArray(e),C=S.length,w=i?S.map((e,t)=>(0,b.cloneElement)(e,{key:`cb-${t}`})):[],T=i?S.map((e,t)=>(0,b.cloneElement)(e,{key:`ca-${t}`})):[],E=i?[...w,...S,...T]:S,[D,O]=(0,b.useState)([]),{width:k}=d(),A=(0,b.useCallback)(()=>{if(!f.carousel.current)return;let e=Number(n.slice(0,-2)),t=f.childRefs.current.map(t=>{if(!t)return 0;let n=getComputedStyle(t),r=parseFloat(n.marginLeft)||0,i=parseFloat(n.marginRight)||0;return t.offsetWidth+r+i+e});O(e=>e.length===t.length&&e.every((e,n)=>e===t[n])?e:t)},[n]);(0,b.useEffect)(()=>{A()},[e,k,A]),(0,b.useEffect)(()=>{let e=f.carousel.current;if(!e)return;let t=null,n=new ResizeObserver(()=>{t&&cancelAnimationFrame(t),t=requestAnimationFrame(()=>{A(),f.updateControls.current()})});return n.observe(e),e.parentElement&&n.observe(e.parentElement),()=>{n.disconnect(),t&&cancelAnimationFrame(t)}},[A,i]);let j=(0,b.useMemo)(()=>{let e=[],t=0;for(let n of D)e.push(t),t+=n;return e},[D]);(0,b.useEffect)(()=>{f.hasInitialized.current=!1},[i]),(0,b.useEffect)(()=>{i&&f.carousel.current&&j.length&&!f.hasInitialized.current&&(f.carousel.current.scrollLeft=(j[C]||0)-Number(n.slice(0,-2))*2,f.hasInitialized.current=!0),M()},[k,j,C,i]),(0,b.useEffect)(()=>{if(!i)return;if(!a){f.animationFrameId.current&&(cancelAnimationFrame(f.animationFrameId.current),f.animationFrameId.current=null);return}let e,t=()=>{if(!f.carousel.current)return;if(f.isSliding.current||f.isHovered.current){f.animationFrameId.current=requestAnimationFrame(t);return}let e=f.carousel.current,n=e.scrollLeft+s;if(i&&j.length&&D.length){let e=j[j.length-1]+(D[D.length-1]||0),t=j[C]||0,r=j[C+S.length]||e;n>r+D[0]/2&&(n-=r-t)}e.scrollLeft=n,M(),f.animationFrameId.current=requestAnimationFrame(t)};return e=setTimeout(()=>{f.animationFrameId.current=requestAnimationFrame(t)},500),()=>{e&&clearTimeout(e),f.animationFrameId.current&&(cancelAnimationFrame(f.animationFrameId.current),f.animationFrameId.current=null)}},[a,s,i,j,D,C,S.length]);let M=()=>{let e=f.carousel.current;if(!e)return;if(i){m(!0),g(!0);return}let{scrollLeft:t,scrollWidth:n,clientWidth:r}=e;m(t>0),g(t<n-r-1)};f.updateControls.current=M;let N=()=>{if(f.carousel.current){if(i&&j.length&&D.length){let e=f.carousel.current.scrollLeft,t=j[j.length-1]+(D[D.length-1]||0),n=j[C]||0,r=j[C+S.length]||t;e<n-D[0]/2?f.carousel.current.scrollLeft=e+(j[S.length+C]-n):e>r+D[0]/2&&(f.carousel.current.scrollLeft=e-(r-n))}M()}},P=(e,t,n=300)=>{if(f.isSliding.current)return;f.isSliding.current=!0,y(!0);let r=e.scrollLeft,i=t-r,a=performance.now(),o=e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,s=t=>{let c=t-a,l=Math.min(c/n,1);e.scrollLeft=r+i*o(l),l<1?requestAnimationFrame(s):(f.isSliding.current=!1,y(!1),M())};requestAnimationFrame(s)},F=(0,b.useCallback)(()=>{if(!f.carousel.current||!j.length||!D.length)return;let e=f.carousel.current,t=e.offsetWidth,r=e.scrollLeft,a=j.findIndex(e=>e>r);a===-1?a=j.length-1:a>0&&a--;let o=0,s=0;for(let e=a;e<j.length&&(o+=D[e],s++,!(o>=t));e++);let c,l=a+s-1;c=j[l]+D[l]>r+t+1?l:a+s;let u=j[c]-Number(n.slice(0,-2))*2;u<0&&(u=0),i&&(u=(j[C]||0)+u-(j[C]||0)),P(f.carousel.current,u,400)},[j,D,n,C,i,S.length]),I=(0,b.useCallback)(()=>{if(!f.carousel.current||!j.length||!D.length)return;let e=f.carousel.current,t=e.offsetWidth,r=e.scrollLeft,a=0;for(let e=0;e<j.length;e++)if(j[e]>r){a=e-1;break}a<0&&(a=0);let o=0,s=0;for(let e=a;e>=0&&(o+=D[e],o<=t);e--)s++;let c=a;i||(c=Math.max(s-1,c));let l=j[c]+D[c]-t+Number(n.slice(0,-2));l<0&&(l=0),i&&(l=(j[C]||0)+l-(j[C]||0)+Number(n.slice(0,-2))),P(f.carousel.current,l,400)},[j,D,n,C,i]),L=e=>`pageX`in e?e.pageX:`touches`in e?e.touches[0].pageX:0,R=e=>{f.drag.current.isDown=!0,f.drag.current.startX=e.pageX-(f.carousel.current?.offsetLeft||0),f.drag.current.scrollLeft=f.carousel.current?.scrollLeft||0,f.drag.current.isDragging=!0,U()},z=()=>{f.drag.current.isDown=!1,f.drag.current.isDragging=!1,U()},B=()=>{f.drag.current.isDown&&(f.drag.current.isDown=!1,f.drag.current.isDragging=!1,U())},V=e=>{if(!f.drag.current.isDown){f.drag.current.isMove=!1;return}e.preventDefault();let t=L(e)-(f.carousel.current?.offsetLeft||0)-f.drag.current.startX;Math.abs(t)>5&&(f.drag.current.isMove=!0),f.carousel.current&&(f.carousel.current.scrollLeft=f.drag.current.scrollLeft-t,M())},H=e=>{f.drag.current.isMove&&(e.preventDefault(),e.stopPropagation())},U=()=>{f.carousel.current&&(f.drag.current.isDragging?f.carousel.current.classList.add(v.dragging):f.carousel.current.classList.remove(v.dragging))},W=()=>{f.isHovered.current=!0},G=()=>{f.isHovered.current=!1};return(0,x.jsxs)(`div`,{className:[`n23mSliderScroll`,t].filter(Boolean).join(` `),style:{...r({"--sliderscroll-g":n,height:`calc(100% - 60px)`}),...l},onMouseEnter:W,onMouseLeave:G,children:[(0,x.jsx)(`div`,{className:[v.n23mSliderScrollWrapper,`n23mSliderScrollWrapper`].join(` `),children:(0,x.jsx)(`div`,{className:v.n23mSliderScrollTrack,ref:f.carousel,onClick:H,onScroll:N,onMouseDown:R,onMouseLeave:B,onMouseUp:z,onMouseMove:V,children:E.map((e,t)=>(0,x.jsx)(`div`,{ref:e=>{f.childRefs.current[t]=e},style:{display:`inline-block`},children:e},e.key||t))})}),(0,x.jsx)(`div`,{className:[v.n23mSliderScrollControls,`n23mSliderScrollControls`].join(` `),children:(0,x.jsxs)(`div`,{className:[v.n23mSliderScrollControlsButtons,`n23mSliderScrollControlsButtons`].join(` `),children:[(0,x.jsx)(o,{variant:`secondary`,height:`50px`,width:`50px`,padding:0,title:`Previous`,"aria-label":`Previous`,onClick:I,disabled:_||!p,children:(0,x.jsx)(u,{width:24,height:24})}),(0,x.jsx)(o,{variant:`secondary`,height:`50px`,width:`50px`,padding:0,title:`Next`,"aria-label":`Next`,onClick:F,disabled:_||!h,children:(0,x.jsx)(c,{width:24,height:24})})]})})]})},S.displayName=`SliderScroll`})))()}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{a(),C(),w=n(),T={title:`Slider/SliderScroll`,component:S,tags:[`autodocs`],parameters:{layout:`centered`,docs:{description:{component:`
This is a SliderScroll component that can be used to display a series of images or other content in a scrollable format. It supports various properties such as the number of items to show, the number of items to scroll, and more.

You can import the SliderScroll component from the library and use it in your application as follows:
\`\`\`tsx
import { SliderScroll } from 'najwer23morsels/lib/SliderScroll';
\`\`\`
        `}}}},E=[{color:`red`,label:`1`,href:`/here1`},{color:`blue`,label:`2`,href:`/here2`},{color:`orange`,label:`3`,href:`/here3`},{color:`green`,label:`4`,href:`/here4`},{color:`pink`,label:`5`,href:`/here5`},{color:`purple`,label:`6`,href:`/here6`},{color:`orangered`,label:`7`,href:`/here7`}],D={width:`200px`,height:`340px`,display:`flex`,justifyContent:`center`,alignItems:`center`},O=({color:e,label:t,width:n=`200px`})=>(0,w.jsx)(`div`,{style:{...D,width:n,background:e},children:(0,w.jsx)(i,{color:`white`,mobileSize:60,desktopSize:60,children:t})}),k=({color:e,label:t,href:n})=>(0,w.jsx)(`a`,{draggable:!1,href:n,style:{...D,background:e,textDecoration:`none`},children:(0,w.jsx)(i,{color:`white`,mobileSize:60,desktopSize:60,children:t})}),A=(e=!1)=>E.map(({label:t,color:n},r)=>(0,w.jsx)(O,{color:n,label:t,width:e?`${[180,220,260,300,320,240,200][r]}px`:void 0},t)),j=(e,t)=>(0,w.jsx)(`div`,{style:{width:`min(700px, calc(100vw - 50px))`,height:`400px`},children:(0,w.jsx)(S,{...e,children:t})}),M={args:{gap:`10px`},render:e=>j(e,A())},N={args:{gap:`10px`,isCircular:!0},render:e=>j(e,A())},P={args:{gap:`10px`,isCircular:!0},render:e=>j(e,A(!0))},F={args:{gap:`10px`,isCircular:!0,autoPlay:!0,autoPlaySpeed:.5},render:e=>j(e,A(!0))},I={args:{gap:`10px`},render:e=>j(e,E.map(({label:e,color:t,href:n})=>(0,w.jsx)(k,{color:t,label:e,href:n},e)))},L={args:{gap:`10px`},render:e=>j(e,Array.from({length:20},(e,t)=>(0,w.jsx)(`a`,{draggable:!1,href:`/jkg`,style:{display:`block`,width:`300px`,height:`340px`,flexShrink:0},children:(0,w.jsx)(`img`,{draggable:!1,src:`https://picsum.photos/seed/slider-${t}/300/340`,alt:`Slide ${t+1}`,width:300,height:340,style:{height:`100%`,width:`100%`,objectFit:`cover`,display:`block`}})},t)))},R=[`Default`,`SliderScrollCircular`,`SliderScrollCircularDifferentSizes`,`SliderScrollCircularDifferentSizesAutoplay`,`SliderScrollWithLinksAsItem`,`SliderScrollWithImgLinksAsItem`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
  },
  render: (args) => renderSlider(args, renderSlides()),
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
    isCircular: true,
  },
  render: (args) => renderSlider(args, renderSlides()),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
    isCircular: true,
  },
  render: (args) => renderSlider(args, renderSlides(true)),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
    isCircular: true,
    autoPlay: true,
    autoPlaySpeed: 0.5,
  },
  render: (args) => renderSlider(args, renderSlides(true)),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
  },
  render: (args) =>
    renderSlider(
      args,
      slides.map(({ label, color, href }) => <SlideLink key={label} color={color} label={label} href={href} />),
    ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    gap: '10px',
  },
  render: (args) =>
    renderSlider(
      args,
      Array.from({ length: 20 }, (_, index) => (
        <a
          draggable={false}
          href="/jkg"
          key={index}
          style={{
            display: 'block',
            width: '300px',
            height: '340px',
            flexShrink: 0,
          }}
        >
          <img
            draggable={false}
            src={\`https://picsum.photos/seed/slider-\${index}/300/340\`}
            alt={\`Slide \${index + 1}\`}
            width={300}
            height={340}
            style={{
              height: '100%',
              width: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </a>
      )),
    ),
}`,...L.parameters?.docs?.source}}}})))()}z();export{M as Default,N as SliderScrollCircular,P as SliderScrollCircularDifferentSizes,F as SliderScrollCircularDifferentSizesAutoplay,L as SliderScrollWithImgLinksAsItem,I as SliderScrollWithLinksAsItem,R as __namedExportsOrder,T as default};