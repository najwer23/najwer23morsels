import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{at as n,ot as r,st as i,w as a}from"./iframe-CylUjX0p.js";import{n as o,t as s}from"./TextBox-DpfFZOPQ.js";import{n as c,t as l}from"./Typography-ixIFP6t4.js";import{n as u,t as d}from"./Button-DYhNINqh.js";import{c as f,t as p,u as m}from"./Icons-CuGUJeCA.js";import{n as h,t as g}from"./Loader-Dt5_Yarj.js";import{r as _,t as v}from"./hooks-SQIp-3CE.js";var y,b,x,S,C,w,T,E,D;function O(){return(O=t((()=>{y=`_n23mSlider_x1hq0_2`,b=`_dragging_x1hq0_5`,x=`_n23mSliderContainerSlider_x1hq0_11`,S=`_n23mSliderSlideWrapper_x1hq0_21`,C=`_n23mSliderSlide_x1hq0_21`,w=`_n23mSliderControls_x1hq0_44`,T=`_n23mSliderControlsButtons_x1hq0_51`,E=`_n23mSliderCounter_x1hq0_57`,D={n23mSlider:y,dragging:b,n23mSliderContainerSlider:x,n23mSliderSlideWrapper:S,n23mSliderSlide:C,n23mSliderControls:w,n23mSliderControlsButtons:T,n23mSliderCounter:E}})))()}var k,A,j,M;function N(){return(N=t((()=>{k=e(n(),1),d(),v(),p(),g(),l(),O(),A=a(),j=(e,t,n=!1,r)=>(n?e.slice(0,t):e.slice(-t)).map((e,t)=>k.cloneElement(e,{key:`${n?`clone-first`:`clone-last`}-${t} ${r}`,className:e.props.className})),M=({isCircular:e=!1,children:t,className:n,loading:r=!1,loaderColor:i=`black`,slidesConfig:a={mobile:{items:1,slidesToScroll:1},tablet:{items:2,slidesToScroll:2},desktop:{items:3,slidesToScroll:3}},slideSpacingPx:o=10})=>{let s=k.Children.toArray(t).filter(k.isValidElement),{width:l}=_(),[d,p]=(0,k.useState)(0),g=(0,k.useRef)(null),v=(0,k.useRef)(null),[y,b]=(0,k.useState)(e?s.length*2:0),[x,S]=(0,k.useState)(!1),C=(0,k.useRef)([]),[w,T]=(0,k.useState)(null),[E,O]=(0,k.useState)(0),M=(0,k.useRef)(!1),N,P,F,I;l<767.98?(N=a.mobile.items,P=a.mobile.slidesToScroll,F=`transform 0.4s cubic-bezier(.4,0,.2,1)`,I=450):l<1199.98?(N=a.tablet.items,P=a.tablet.slidesToScroll,F=`transform 0.4s cubic-bezier(.4,0,.2,1)`,I=450):(N=a.desktop.items,P=a.desktop.slidesToScroll,F=`transform 0.4s cubic-bezier(.4,0,.2,1)`,I=450),(0,k.useLayoutEffect)(()=>{g.current&&p(g.current.offsetWidth),b(e?s.length*2:0)},[r,e,N,s.length,l]),(0,k.useLayoutEffect)(()=>{let e=g.current;if(!e)return;let t=new ResizeObserver(()=>{p(e.offsetWidth)});return t.observe(e),()=>t.disconnect()},[r]);let L=(d-o*(N-1))/N,R=e?[...j(s,s.length,!1,1),...s,...j(s,s.length,!1,2),...j(s,s.length,!0,3),...j(s,s.length,!0,4)]:s,z=e=>{e.touches.length===1&&(T(e.touches[0].clientX),O(0),M.current=!0,v.current&&v.current.classList.add(D.dragging))},B=e=>{w!==null&&O(e.touches[0].clientX-w)},V=()=>{E>50&&!(x||!e&&y===0)?K():E<-50&&!(x||!e&&y+N>=s.length)&&G(),T(null),O(0),M.current=!1,v.current&&v.current.classList.remove(D.dragging)},H=e=>{T(e.clientX),O(0),M.current=!0,v.current&&v.current.classList.add(D.dragging)},U=e=>{w!==null&&O(e.clientX-w)},W=()=>{E>50&&!(x||!e&&y===0)?K():E<-50&&!(x||!e&&y+N>=s.length)&&G(),T(null),O(0),M.current=!1,v.current&&v.current.classList.remove(D.dragging)};(0,k.useLayoutEffect)(()=>{C.current.forEach((e,t)=>{if(!e)return;let n=0,r=0;N===1&&s.length!==1?(n=40,r=40):N===2?(n=20,r=20):N===4?(n=10,r=10):N===3&&(n=12.5,r=12.5);let i=(t-y)*(L+o-r)+(d-(L-n)*N-o*(N-1))/2;e.style.transition=x?F:`none`,e.style.transform=`translateX(${i}px)`})},[y,d,x,R.length,N,L,o,r]),(0,k.useLayoutEffect)(()=>{if(!x)return;let t,n=()=>{let r=y;y<N*2&&e?r=y+s.length*2:y>=s.length*2+N&&e&&(r=y-s.length),r!==y&&e&&b(r),S(!1),C.current.forEach(e=>{e&&e.removeEventListener(`transitionend`,n)}),clearTimeout(t)};return C.current.forEach(e=>{e&&e.addEventListener(`transitionend`,n)}),t=window.setTimeout(()=>{S(!1),C.current.forEach(e=>{e&&e.removeEventListener(`transitionend`,n)})},I),()=>{C.current.forEach(e=>{e&&e.removeEventListener(`transitionend`,n)}),clearTimeout(t)}},[y,e,x,s.length,N,R.length,r]);let G=()=>{x||(S(!0),b(e=>e+P))},K=()=>{x||(S(!0),b(e=>e-P))};return(0,A.jsxs)(`div`,{ref:v,className:[D.n23mSlider,`n23mSlider`,n].filter(Boolean).join(` `),style:{height:r?`calc(100% - 2px)`:`calc(100% - 60px)`},children:[r&&(0,A.jsx)(h,{loaderColor:i}),!r&&(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(`div`,{className:D.n23mSliderContainerSlider,onTouchStart:z,onTouchMove:B,onTouchEnd:V,onMouseDown:H,onMouseMove:U,onMouseUp:W,children:(0,A.jsx)(`div`,{className:[D.n23mSliderSlideWrapper,`n23mSliderSlideWrapper`].join(` `),ref:g,style:{gap:`${o}px`},children:R.map((e,t)=>(0,A.jsx)(`div`,{ref:e=>{C.current[t]=e},className:D.n23mSliderSlide,style:{width:N===1&&s.length===1?`100%`:N===1?`calc(${L}px - 40px)`:N===2?`calc(${L}px - 20px)`:N===3?`calc(${L}px - 12.5px)`:N===4?`calc(${L}px - 10px)`:`${L}px`},"aria-hidden":t<y||t>=y+N,children:e},e.key??t))})}),(0,A.jsxs)(`div`,{className:[D.n23mSliderControls,`n23mSliderControls`].join(` `),style:{justifyContent:N===1?`space-between`:`flex-end`},children:[N===1&&(0,A.jsx)(`div`,{className:[D.n23mSliderCounter,`n23mSliderCounter`].join(` `),children:(0,A.jsx)(c,{variant:`body`,tag:`span`,children:e?`${(()=>{if(!e)return y;let t=s.length;return t<1?0:(y+t)%t})()+1} / ${s.length}`:`${y+1} / ${s.length}`})}),(0,A.jsxs)(`div`,{className:[D.n23mSliderControlsButtons,`n23mSliderControlsButtons`].join(` `),children:[(0,A.jsx)(u,{variant:`secondary`,height:`50px`,width:`50px`,padding:0,title:`Previous slide`,"aria-label":`Previous slide`,onClick:K,disabled:x||!e&&y===0,children:(0,A.jsx)(m,{width:24,height:24})}),(0,A.jsx)(u,{variant:`secondary`,height:`50px`,width:`50px`,padding:0,title:`Next slide`,"aria-label":`Next slide`,onClick:G,disabled:x||!e&&y+N>=s.length,children:(0,A.jsx)(f,{width:24,height:24})})]})]})]})]})},M.displayName=`Slider`})))()}function P(){return(P=t((()=>{N()})))()}var F,I,L,R,z,B,V,H,U,W,G,K,q;function J(){return(J=t((()=>{r(),F=n(),s(),P(),I=a(),i(),{action:L}=__STORYBOOK_MODULE_ACTIONS__,R={title:`Slider/Slider`,component:M,parameters:{layout:`centered`,docs:{description:{component:`
This is a multi-slide slider component that can be used to display multiple items in a carousel format. It supports various properties such as circular navigation, loading states, and more.

You can import the Slider component from the library and use it in your application as follows:
\`\`\`tsx
import { Slider } from 'najwer23morsels/lib/Slider';
\`\`\`
        `}}},tags:[`autodocs`]},z={display:`flex`,justifyContent:`center`,alignItems:`center`},B=[{color:`red`,label:`1`,action:L(`on-click-1`)},{color:`blue`,label:`2`,action:L(`on-click-2`)},{color:`orange`,label:`3`,action:L(`on-click-3`)},{color:`green`,label:`4`,action:L(`on-click-4`)},{color:`pink`,label:`5`,action:L(`on-click-5`)}],V=({color:e,label:t,onClick:n})=>(0,I.jsx)(`div`,{style:{background:e,...z},onClick:n,children:(0,I.jsx)(o,{color:`white`,mobileSize:60,desktopSize:60,children:t})}),H={args:{},render:e=>(0,I.jsx)(`div`,{style:{width:`min(700px,calc(100vw - 50px))`,height:`400px`},children:(0,I.jsx)(M,{...e,children:B.map(({color:e,label:t,action:n})=>(0,I.jsx)(V,{color:e,label:t,onClick:n},t))})})},U={args:{isCircular:!0},render:e=>(0,I.jsx)(`div`,{style:{width:`min(700px,calc(100vw - 50px))`,height:`400px`},children:(0,I.jsx)(M,{...e,children:B.map(({color:e,label:t,action:n})=>(0,I.jsx)(V,{color:e,label:t,onClick:n},t))})})},W={args:{},render:()=>(0,I.jsx)(()=>{let[e,t]=(0,F.useState)(!0);return(0,F.useEffect)(()=>{let e=setInterval(()=>{t(e=>!e)},3e3);return()=>clearInterval(e)},[]),(0,I.jsx)(`div`,{style:{width:`min(700px,calc(100vw - 50px))`,height:`400px`},children:(0,I.jsx)(M,{loading:e,children:B.map(({color:e,label:t,action:n})=>(0,I.jsx)(V,{color:e,label:t,onClick:n},`loading-${t}`))})})},{})},G={args:{isCircular:!1,slidesConfig:{mobile:{items:1,slidesToScroll:1},tablet:{items:1,slidesToScroll:1},desktop:{items:1,slidesToScroll:1}}},render:e=>(0,I.jsx)(`div`,{style:{width:`min(700px,calc(100vw - 50px))`,height:`400px`},children:(0,I.jsx)(M,{...e,children:(0,I.jsx)(V,{color:B[0].color,label:B[0].label,onClick:B[0].action})})})},K={args:{isCircular:!0,slidesConfig:{mobile:{items:1,slidesToScroll:1},tablet:{items:2,slidesToScroll:2},desktop:{items:2,slidesToScroll:2}}},render:e=>(0,I.jsx)(`div`,{style:{width:`min(700px,calc(100vw - 50px))`,height:`400px`},children:(0,I.jsxs)(M,{...e,children:[(0,I.jsx)(V,{color:B[0].color,label:B[0].label,onClick:B[0].action}),(0,I.jsx)(V,{color:B[1].color,label:B[1].label,onClick:B[1].action}),(0,I.jsx)(V,{color:B[0].color,label:B[0].label,onClick:B[0].action}),(0,I.jsx)(V,{color:B[1].color,label:B[1].label,onClick:B[1].action})]})})},q=[`Default`,`SliderCircular`,`SliderLoading`,`Slider1Slide`,`Slider2Slides`],H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {},
  render: (args) => (
    <div style={{ width: 'min(700px,calc(100vw - 50px))', height: '400px' }}>
      <Slider {...args}>
        {slides.map(({ color, label, action }) => (
          <Slide key={label} color={color} label={label} onClick={action} />
        ))}
      </Slider>
    </div>
  ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    isCircular: true,
  },
  render: (args) => (
    <div style={{ width: 'min(700px,calc(100vw - 50px))', height: '400px' }}>
      <Slider {...args}>
        {slides.map(({ color, label, action }) => (
          <Slide key={label} color={color} label={label} onClick={action} />
        ))}
      </Slider>
    </div>
  ),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {},
  render: () => {
    const LoadingToggle = () => {
      const [loading, setLoading] = useState(true);

      useEffect(() => {
        const interval = setInterval(() => {
          setLoading((prev) => !prev);
        }, 3000);

        return () => clearInterval(interval);
      }, []);

      return (
        <div style={{ width: 'min(700px,calc(100vw - 50px))', height: '400px' }}>
          <Slider loading={loading}>
            {slides.map(({ color, label, action }) => (
              <Slide key={\`loading-\${label}\`} color={color} label={label} onClick={action} />
            ))}
          </Slider>
        </div>
      );
    };

    return <LoadingToggle />;
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    isCircular: false,
    slidesConfig: {
      mobile: {
        items: 1,
        slidesToScroll: 1,
      },
      tablet: {
        items: 1,
        slidesToScroll: 1,
      },
      desktop: {
        items: 1,
        slidesToScroll: 1,
      },
    },
  },
  render: (args) => (
    <div style={{ width: 'min(700px,calc(100vw - 50px))', height: '400px' }}>
      <Slider {...args}>
        <Slide color={slides[0].color} label={slides[0].label} onClick={slides[0].action} />
      </Slider>
    </div>
  ),
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    isCircular: true,
    slidesConfig: {
      mobile: {
        items: 1,
        slidesToScroll: 1,
      },
      tablet: {
        items: 2,
        slidesToScroll: 2,
      },
      desktop: {
        items: 2,
        slidesToScroll: 2,
      },
    },
  },
  render: (args) => (
    <div style={{ width: 'min(700px,calc(100vw - 50px))', height: '400px' }}>
      <Slider {...args}>
        <Slide color={slides[0].color} label={slides[0].label} onClick={slides[0].action} />
        <Slide color={slides[1].color} label={slides[1].label} onClick={slides[1].action} />
        <Slide color={slides[0].color} label={slides[0].label} onClick={slides[0].action} />
        <Slide color={slides[1].color} label={slides[1].label} onClick={slides[1].action} />
      </Slider>
    </div>
  ),
}`,...K.parameters?.docs?.source}}}})))()}J();export{H as Default,G as Slider1Slide,K as Slider2Slides,U as SliderCircular,W as SliderLoading,q as __namedExportsOrder,R as default};