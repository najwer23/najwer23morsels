import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,at as n,ot as r,st as i,w as a,x as o}from"./iframe-CylUjX0p.js";import{n as s,t as c}from"./TextBox-DpfFZOPQ.js";import{n as l,t as u}from"./Button-DYhNINqh.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z;function B(){return(B=e((()=>{r(),d=n(),c(),o(),u(),f=a(),i(),{action:p}=__STORYBOOK_MODULE_ACTIONS__,m=Object.keys(t.default.components.button.variants),h=l,g={title:`Button/Button`,component:h,parameters:{layout:`centered`,docs:{description:{component:`
A customizable button component supporting theme-based color variants, loading states, disabled states, and custom dimensions.

Button colors are inherited from the active Theme. Use the Storybook theme toolbar to preview different color palettes.

Variants: ${m.map(e=>`\`${e}\``).join(`, `)}.

### Copy variant

With \`variant="copy"\` the button copies \`textToCopy\` to the clipboard (\`textToCopy\` is required for this variant and not allowed for the others).

After a successful copy it switches to the \`success\` variant for 800ms. A visually hidden live region announces "Copied" to screen readers.

If no children are passed, a default "Copy" label is rendered.

\`navigator.clipboard\` requires a secure context (HTTPS or localhost).

Import:
\`\`\`tsx
import { Button } from 'najwer23morsels/lib/Button';
\`\`\`
        `}}},tags:[`autodocs`],argTypes:{variant:{control:`select`,options:m,description:`Button color variant provided by the active Theme.`},textToCopy:{control:`text`,description:'Text copied to the clipboard. Required when `variant="copy"`.'},padding:{control:`text`},margin:{control:`text`},height:{control:`text`},width:{control:`text`},loading:{control:`boolean`},disabled:{control:`boolean`}},args:{type:`button`,variant:`primary`,height:`42px`,padding:`0 10px`,onClick:p(`button-click`)}},_={variant:`copy`,textToCopy:`Hagagagga`,height:`auto`,padding:`0px 3px`},v=(e,t,n)=>(0,f.jsx)(h,{...e,children:(0,f.jsx)(s,{mobileSize:14,desktopSize:14,fontWeight:n,color:`inherit`,children:t})}),y={render:e=>v(e,`Button`)},b={args:{variant:`primary`},render:e=>v(e,`Save changes`)},x={args:{variant:`secondary`},render:e=>v(e,`Close`)},S={args:{variant:`danger`},render:e=>v(e,`Delete`)},C={args:{variant:`success`},render:e=>v(e,`Sign up`)},w={args:{variant:`menu`},render:e=>v(e,`Menu`)},T={args:{variant:`disabled`},render:e=>v(e,`Disabled`)},E={args:{variant:`danger`,disabled:!0},render:e=>v(e,`Disabled via prop`)},D={args:{loaderMobileSize:14,loaderDesktopSize:14},render:e=>{let[t,n]=(0,d.useState)(!0);return(0,d.useEffect)(()=>{let e=setInterval(()=>{n(e=>!e)},3e3);return()=>clearInterval(e)},[]),(0,f.jsx)(h,{...e,loading:t,children:(0,f.jsx)(s,{mobileSize:14,desktopSize:14,color:`inherit`,children:`Save changes`})})}},O={args:{width:`80px`},render:e=>v(e,`Small`)},k={args:{width:`220px`},render:e=>v(e,`Large button`)},A={args:{width:`100%`},decorators:[e=>(0,f.jsx)(`div`,{style:{width:`320px`},children:(0,f.jsx)(e,{})})],render:e=>v(e,`Full width`)},j={args:{variant:`copy`,textToCopy:`Hagagagga`},render:e=>v(e,`Copy`,600)},M={name:`Copy / Small`,args:_},N={name:`Copy / Custom label`,args:{variant:`copy`,textToCopy:`npm install najwer23morsels`},render:e=>v(e,`Copy command`,600)},P={name:`Copy / Custom size`,args:{variant:`copy`,textToCopy:`Hagagagga`,height:`42px`,width:`120px`,padding:`0 12px`},render:e=>v(e,`Copy`,600)},F={name:`Copy / Full width`,args:{variant:`copy`,textToCopy:`Hagagagga`,height:`42px`,width:`100%`,padding:`0 12px`},decorators:[e=>(0,f.jsx)(`div`,{style:{width:`320px`},children:(0,f.jsx)(e,{})})],render:e=>v(e,`Copy to clipboard`,600)},I={name:`Copy / Code snippet`,args:{variant:`copy`,textToCopy:`npm install najwer23morsels`},render:e=>(0,f.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,gap:`12px`,padding:`8px 8px 8px 16px`,background:`#fff`,border:`1px solid #ddd`,borderRadius:`12px`},children:[(0,f.jsx)(`code`,{style:{fontSize:14},children:e.textToCopy}),(0,f.jsx)(h,{...e,height:`32px`,padding:`0 10px`})]})},L={name:`Copy / Paste to test`,args:{variant:`copy`,textToCopy:`Copied from the Button story`},render:e=>{let[t,n]=(0,d.useState)(``);return(0,f.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`12px`,width:`320px`},children:[v({...e,height:`36px`,padding:`0 12px`},`Copy`,600),(0,f.jsx)(`input`,{value:t,onChange:e=>n(e.target.value),placeholder:`Click Copy, then paste here (Ctrl/Cmd + V)`,style:{height:36,padding:`0 10px`,boxSizing:`border-box`}})]})}},R={render:()=>(0,f.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 180px)`,gap:`16px`},children:m.map(e=>(0,f.jsx)(h,{variant:e,textToCopy:e===`copy`?`Hagagagga`:void 0,onClick:p(e),children:(0,f.jsx)(s,{mobileSize:14,desktopSize:14,color:`inherit`,children:e})},e))})},z=[`Default`,`Primary`,`Secondary`,`Danger`,`Success`,`Menu`,`Disabled`,`DisabledProp`,`ButtonLoading`,`Small`,`Large`,`FullWidth`,`Copy`,`CopyDefault`,`CopyCustomLabel`,`CopyCustomSize`,`CopyFullWidth`,`CopyCodeSnippet`,`CopyPasteToTest`,`AllVariants`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => renderButton(args, 'Button'),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { variant: 'primary' },
  render: (args) => renderButton(args, 'Save changes'),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { variant: 'secondary' },
  render: (args) => renderButton(args, 'Close'),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { variant: 'danger' },
  render: (args) => renderButton(args, 'Delete'),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { variant: 'success' },
  render: (args) => renderButton(args, 'Sign up'),
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { variant: 'menu' },
  render: (args) => renderButton(args, 'Menu'),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: { variant: 'disabled' },
  render: (args) => renderButton(args, 'Disabled'),
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { variant: 'danger', disabled: true },
  render: (args) => renderButton(args, 'Disabled via prop'),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    loaderMobileSize: 14,
    loaderDesktopSize: 14,
  },
  render: (args) => {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
      const interval = setInterval(() => {
        setLoading((prev) => !prev);
      }, 3000);

      return () => clearInterval(interval);
    }, []);

    return (
      <StoryButton {...args} loading={loading}>
        <TextBox mobileSize={14} desktopSize={14} color="inherit">
          Save changes
        </TextBox>
      </StoryButton>
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { width: '80px' },
  render: (args) => renderButton(args, 'Small'),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { width: '220px' },
  render: (args) => renderButton(args, 'Large button'),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { width: '100%' },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => renderButton(args, 'Full width'),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'copy',
    textToCopy: 'Hagagagga',
  },
  render: (args) => renderButton(args, 'Copy', 600),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Small',
  args: COPY_DEFAULT_ARGS,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Custom label',
  args: {
    variant: 'copy',
    textToCopy: 'npm install najwer23morsels',
  },
  render: (args) => renderButton(args, 'Copy command', 600),
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Custom size',
  args: {
    variant: 'copy',
    textToCopy: 'Hagagagga',
    height: '42px',
    width: '120px',
    padding: '0 12px',
  },
  render: (args) => renderButton(args, 'Copy', 600),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Full width',
  args: {
    variant: 'copy',
    textToCopy: 'Hagagagga',
    height: '42px',
    width: '100%',
    padding: '0 12px',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
  render: (args) => renderButton(args, 'Copy to clipboard', 600),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Code snippet',
  args: {
    variant: 'copy',
    textToCopy: 'npm install najwer23morsels',
  },
  render: (args) => (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '8px 8px 8px 16px',
        background: '#fff',
        border: '1px solid #ddd',
        borderRadius: '12px',
      }}
    >
      <code style={{ fontSize: 14 }}>{args.textToCopy}</code>
      <StoryButton {...args} height="32px" padding="0 10px" />
    </div>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  name: 'Copy / Paste to test',
  args: {
    variant: 'copy',
    textToCopy: 'Copied from the Button story',
  },
  render: (args) => {
    const [value, setValue] = useState('');

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', width: '320px' }}>
        {renderButton({ ...args, height: '36px', padding: '0 12px' }, 'Copy', 600)}
        <input
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="Click Copy, then paste here (Ctrl/Cmd + V)"
          style={{ height: 36, padding: '0 10px', boxSizing: 'border-box' }}
        />
      </div>
    );
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(2, 180px)',
        gap: '16px',
      }}
    >
      {VARIANTS.map((variant) => (
        <StoryButton
          key={variant}
          variant={variant}
          textToCopy={variant === 'copy' ? 'Hagagagga' : undefined}
          onClick={action(variant)}
        >
          <TextBox mobileSize={14} desktopSize={14} color="inherit">
            {variant}
          </TextBox>
        </StoryButton>
      ))}
    </div>
  ),
}`,...R.parameters?.docs?.source}}}})))()}B();export{R as AllVariants,D as ButtonLoading,j as Copy,I as CopyCodeSnippet,N as CopyCustomLabel,P as CopyCustomSize,M as CopyDefault,F as CopyFullWidth,L as CopyPasteToTest,S as Danger,y as Default,T as Disabled,E as DisabledProp,A as FullWidth,k as Large,w as Menu,b as Primary,x as Secondary,O as Small,C as Success,z as __namedExportsOrder,g as default};