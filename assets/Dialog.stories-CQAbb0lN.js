import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,ot as n,st as r,w as i}from"./iframe-CylUjX0p.js";import{n as a,t as o}from"./TextBox-DpfFZOPQ.js";import{n as s,t as c}from"./Typography-ixIFP6t4.js";import{n as l,t as u}from"./Button-DYhNINqh.js";import{n as d,t as f}from"./Input-B8j8kShE.js";import{n as p,t as m}from"./Form-BqI92QNR.js";import{t as h}from"./Grid-MUhr5Zjg.js";import{t as g}from"./Grid-BM4hdIQY.js";import{n as _,t as v}from"./Dialog-BKZ4VtpZ.js";var y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{n(),y=t(),u(),m(),g(),f(),o(),c(),v(),b=i(),r(),{action:x}=__STORYBOOK_MODULE_ACTIONS__,S=`Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged.`,C={title:`Dialog/Dialog`,component:_,parameters:{layout:`centered`,docs:{description:{component:'\nA modal dialog built with the native `<dialog>` element.\n\nIt is controlled with `open` and `onCancel`. `onCancel` runs for the Close button and for the Escape key, so it should set `open` to false.\n\nRecommended content layout: a `Grid` container (`padding="0px 30px 30px 30px"`, `margin="auto"`) with a `Typography` subheading, bottom margin 20px) above the content. All stories use this layout.\n\n```tsx\nimport { Dialog } from \'najwer23morsels/lib/Dialog\';\n```\n      '}}},tags:[`autodocs`],args:{open:!1,widthMax:`600px`}},w=({title:e,widthMax:t,children:n})=>(0,b.jsxs)(h,{layout:`container`,widthMin:`min(calc(${t} - 100px), calc(100vw - 25px))`,padding:`0px 30px 30px 30px`,margin:`auto`,children:[(0,b.jsx)(s,{variant:`subheading`,style:{margin:`0 0 20px 0`},children:e}),n]}),T=({triggerLabel:e,triggerVariant:t=`primary`,title:n,widthMax:r,children:i})=>{let[o,s]=(0,y.useState)(!1),c=()=>s(!1);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(l,{variant:t,height:`40px`,padding:`0 16px`,onClick:()=>s(!0),children:(0,b.jsx)(a,{mobileSize:14,desktopSize:14,color:`inherit`,children:e})}),(0,b.jsx)(_,{open:o,widthMax:r,onCancel:c,children:(0,b.jsx)(w,{title:n,widthMax:r,children:i(c)})})]})},E=({children:e})=>(0,b.jsx)(a,{mobileSize:14,desktopSize:14,margin:`0 0 20px 0`,children:e}),D=({children:e})=>(0,b.jsx)(`div`,{style:{display:`flex`,justifyContent:`flex-end`,gap:`8px`,margin:`20px 0 0 0`},children:e}),O=({variant:e,label:t,onClick:n,loading:r,disabled:i,type:o=`button`})=>(0,b.jsx)(l,{variant:e,type:o,height:`36px`,padding:`0 16px`,onClick:n,loading:r,disabled:i,children:(0,b.jsx)(a,{mobileSize:14,desktopSize:14,color:`inherit`,children:t})}),k={render:()=>(0,b.jsx)(T,{triggerLabel:`Open dialog`,title:`About this app`,widthMax:`600px`,children:()=>(0,b.jsx)(E,{children:S})})},A={parameters:{docs:{description:{story:"Destructive confirmation. The safe action is `secondary`, the risky one is `danger`."}}},render:()=>(0,b.jsx)(T,{triggerLabel:`Delete account`,triggerVariant:`danger`,title:`Delete account?`,widthMax:`420px`,children:e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:`This will permanently remove your account and all its data. This action cannot be undone.`}),(0,b.jsxs)(D,{children:[(0,b.jsx)(O,{variant:`secondary`,label:`Cancel`,onClick:e}),(0,b.jsx)(O,{variant:`danger`,label:`Delete`,onClick:()=>{x(`delete`)(),e()}})]})]})})},j={render:()=>(0,b.jsx)(T,{triggerLabel:`Show success`,triggerVariant:`success`,title:`Payment received`,widthMax:`380px`,children:e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:`Thank you. A receipt has been sent to your email address.`}),(0,b.jsx)(D,{children:(0,b.jsx)(O,{variant:`success`,label:`Done`,onClick:e})})]})})},M={parameters:{docs:{description:{story:`A form inside a dialog. Save is disabled until the name is filled in.`}}},render:()=>{let e=({close:e})=>{let[t,n]=(0,y.useState)(``),[r,i]=(0,y.useState)(``);return(0,b.jsxs)(`form`,{onSubmit:n=>{n.preventDefault(),x(`submit`)({name:t,email:r}),e()},children:[(0,b.jsx)(d,{label:`Name`,name:`dialogInviteName`,placeholder:`Jane Doe`,value:t,onChange:e=>n(e.currentTarget.value),validatorOptions:[{type:`empty`}]}),(0,b.jsx)(d,{label:`Email`,name:`dialogInviteEmail`,type:`email`,placeholder:`jane@example.com`,value:r,onChange:e=>i(e.currentTarget.value)}),(0,b.jsxs)(D,{children:[(0,b.jsx)(O,{variant:`secondary`,label:`Cancel`,onClick:e}),(0,b.jsx)(O,{variant:`primary`,type:`submit`,label:`Send invite`,disabled:!t.trim()})]})]})};return(0,b.jsx)(T,{triggerLabel:`Invite`,title:`Invite a teammate`,widthMax:`460px`,children:t=>(0,b.jsx)(e,{close:t})})}},N={parameters:{docs:{description:{story:`The Save button shows the loader for 2 seconds, then the dialog closes.`}}},render:()=>{let e=({close:e})=>{let[t,n]=(0,y.useState)(!1),r=(0,y.useRef)(null);return(0,y.useEffect)(()=>()=>{r.current&&clearTimeout(r.current)},[]),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:`Save your changes before leaving this page.`}),(0,b.jsxs)(D,{children:[(0,b.jsx)(O,{variant:`secondary`,label:`Discard`,onClick:e,disabled:t}),(0,b.jsx)(O,{variant:`primary`,label:`Save changes`,loading:t,onClick:()=>{n(!0),r.current=setTimeout(e,2e3)}})]})]})};return(0,b.jsx)(T,{triggerLabel:`Leave page`,title:`Unsaved changes`,widthMax:`420px`,children:t=>(0,b.jsx)(e,{close:t})})}},P={parameters:{docs:{description:{story:"Uses the `copy` button variant inside a dialog."}}},render:()=>(0,b.jsx)(T,{triggerLabel:`Share`,triggerVariant:`menu`,title:`Share this page`,widthMax:`480px`,children:()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:`Anyone with the link can view it.`}),(0,b.jsxs)(`div`,{style:{display:`flex`,alignItems:`center`,justifyContent:`space-between`,gap:`12px`,padding:`8px 8px 8px 12px`,border:`1px solid #ccc`,borderRadius:`12px`},children:[(0,b.jsx)(`code`,{style:{fontSize:13,overflow:`hidden`,textOverflow:`ellipsis`,whiteSpace:`nowrap`},children:`https://example.com/share/abc123`}),(0,b.jsx)(l,{variant:`copy`,textToCopy:`https://example.com/share/abc123`,height:`32px`,padding:`0 12px`,children:(0,b.jsx)(a,{mobileSize:14,desktopSize:14,fontWeight:600,color:`inherit`,children:`Copy`})})]})]})})},F={parameters:{docs:{description:{story:`Content taller than the screen. The page behind the dialog does not scroll.`}}},render:()=>(0,b.jsx)(T,{triggerLabel:`Terms of service`,title:`Terms of service`,widthMax:`600px`,children:()=>(0,b.jsx)(b.Fragment,{children:Array.from({length:12},(e,t)=>(0,b.jsx)(E,{children:S},t))})})},I={render:()=>(0,b.jsx)(T,{triggerLabel:`Narrow (320px)`,title:`Heads up`,widthMax:`320px`,children:e=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:`A narrow dialog for short messages.`}),(0,b.jsx)(D,{children:(0,b.jsx)(O,{variant:`primary`,label:`OK`,onClick:e})})]})})},L={render:()=>(0,b.jsx)(T,{triggerLabel:`Wide (900px)`,title:`Release notes`,widthMax:`900px`,children:()=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(E,{children:S}),(0,b.jsx)(E,{children:S})]})})},R=e=>new Promise((t,n)=>{setTimeout(()=>{Number(e.credits)>1e3?n(Error(`Limit is 1000 credits per operation`)):t({code:`OK`,message:`Credits added successfully`})},1e3)}),z=()=>{let[e,t]=(0,y.useState)(!1),[n,r]=(0,y.useState)(0),[i,o]=(0,y.useState)(!1),[s,c]=(0,y.useState)(null),[u,f]=(0,y.useState)(null),m=(0,y.useRef)(null);(0,y.useEffect)(()=>()=>{m.current&&clearTimeout(m.current)},[]);let g=()=>{c(null),f(null)};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(l,{variant:`secondary`,onClick:()=>t(!0),children:(0,b.jsx)(a,{mobileSize:16,desktopSize:16,color:`inherit`,children:`Change Credits`})}),(0,b.jsx)(_,{widthMax:`900px`,open:e,onCancel:()=>{t(!1),m.current=setTimeout(g,300)},children:(0,b.jsx)(w,{title:`Add Credits`,widthMax:`900px`,children:(0,b.jsxs)(p,{onSubmit:async e=>{if(Object.values(e).some(({error:e})=>e))return;let t=Object.fromEntries(Object.entries(e).map(([e,{value:t}])=>[e,t]));o(!0),g();try{let e=await R(t);x(`submit`)(t),c(e)}catch(e){f(e)}finally{o(!1),r(e=>e+1)}},isError:!!u,isPending:i,isSuccess:s?.code===`OK`,errorMsg:u?.message,successMsg:s?.message,children:[(0,b.jsxs)(h,{layout:`columns`,col:{smallDesktop:2},gap:{col:`20px`,row:`0px`},children:[(0,b.jsx)(d,{label:`Credits`,name:`credits`,type:`number`,step:.01,placeholder:`Credits`,validatorOptions:[{type:`decimalDigits`,options:{digits:2}}]}),(0,b.jsx)(d,{label:`Bank Account Number`,name:`bankAccountNumber`,type:`text`,placeholder:`Bank Account Number`})]}),(0,b.jsx)(h,{layout:`flex`,widthMax:`100%`,padding:`0`,justifyContent:`flex-end`,alignItems:`right`,margin:`20px 0 0 0`,children:(0,b.jsx)(l,{type:`submit`,variant:`primary`,children:(0,b.jsx)(a,{desktopSize:16,mobileSize:16,color:`inherit`,children:`Save changes`})})})]},n)})})]})},B={parameters:{docs:{description:{story:"Real-world pattern: `Dialog` with `Grid`, `Typography` and `Form`. The fake request takes 1s and fails above 1000 credits. The form is remounted via `key` after each submit, and state is reset 300ms after closing."}}},render:()=>(0,b.jsx)(z,{})},V=[`Default`,`ConfirmDelete`,`Success`,`FormDialog`,`SavingWithLoader`,`ShareLink`,`LongScrollableContent`,`Narrow`,`Wide`,`BalanceAddForm`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DialogDemo triggerLabel="Open dialog" title="About this app" widthMax="600px">
      {() => <Body>{LOREM}</Body>}
    </DialogDemo>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: { story: 'Destructive confirmation. The safe action is \`secondary\`, the risky one is \`danger\`.' },
    },
  },
  render: () => (
    <DialogDemo triggerLabel="Delete account" triggerVariant="danger" title="Delete account?" widthMax="420px">
      {(close) => (
        <>
          <Body>This will permanently remove your account and all its data. This action cannot be undone.</Body>
          <Actions>
            <ActionButton variant="secondary" label="Cancel" onClick={close} />
            <ActionButton
              variant="danger"
              label="Delete"
              onClick={() => {
                action('delete')();
                close();
              }}
            />
          </Actions>
        </>
      )}
    </DialogDemo>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DialogDemo triggerLabel="Show success" triggerVariant="success" title="Payment received" widthMax="380px">
      {(close) => (
        <>
          <Body>Thank you. A receipt has been sent to your email address.</Body>
          <Actions>
            <ActionButton variant="success" label="Done" onClick={close} />
          </Actions>
        </>
      )}
    </DialogDemo>
  ),
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'A form inside a dialog. Save is disabled until the name is filled in.' } },
  },
  render: () => {
    const Form: React.FC<{ close: () => void }> = ({ close }) => {
      const [name, setName] = useState('');
      const [email, setEmail] = useState('');

      return (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            action('submit')({ name, email });
            close();
          }}
        >
          <Input
            label="Name"
            name="dialogInviteName"
            placeholder="Jane Doe"
            value={name}
            onChange={(e) => setName(e.currentTarget.value)}
            validatorOptions={[{ type: 'empty' }]}
          />
          <Input
            label="Email"
            name="dialogInviteEmail"
            type="email"
            placeholder="jane@example.com"
            value={email}
            onChange={(e) => setEmail(e.currentTarget.value)}
          />
          <Actions>
            <ActionButton variant="secondary" label="Cancel" onClick={close} />
            <ActionButton variant="primary" type="submit" label="Send invite" disabled={!name.trim()} />
          </Actions>
        </form>
      );
    };

    return (
      <DialogDemo triggerLabel="Invite" title="Invite a teammate" widthMax="460px">
        {(close) => <Form close={close} />}
      </DialogDemo>
    );
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'The Save button shows the loader for 2 seconds, then the dialog closes.' } },
  },
  render: () => {
    const Saving: React.FC<{ close: () => void }> = ({ close }) => {
      const [saving, setSaving] = useState(false);
      const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

      useEffect(
        () => () => {
          if (timer.current) clearTimeout(timer.current);
        },
        [],
      );

      return (
        <>
          <Body>Save your changes before leaving this page.</Body>
          <Actions>
            <ActionButton variant="secondary" label="Discard" onClick={close} disabled={saving} />
            <ActionButton
              variant="primary"
              label="Save changes"
              loading={saving}
              onClick={() => {
                setSaving(true);
                timer.current = setTimeout(close, 2000);
              }}
            />
          </Actions>
        </>
      );
    };

    return (
      <DialogDemo triggerLabel="Leave page" title="Unsaved changes" widthMax="420px">
        {(close) => <Saving close={close} />}
      </DialogDemo>
    );
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Uses the \`copy\` button variant inside a dialog.' } },
  },
  render: () => (
    <DialogDemo triggerLabel="Share" triggerVariant="menu" title="Share this page" widthMax="480px">
      {() => (
        <>
          <Body>Anyone with the link can view it.</Body>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '8px 8px 8px 12px',
              border: '1px solid #ccc',
              borderRadius: '12px',
            }}
          >
            <code style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              https://example.com/share/abc123
            </code>
            <Button variant="copy" textToCopy="https://example.com/share/abc123" height="32px" padding="0 12px">
              <TextBox mobileSize={14} desktopSize={14} fontWeight={600} color="inherit">
                Copy
              </TextBox>
            </Button>
          </div>
        </>
      )}
    </DialogDemo>
  ),
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Content taller than the screen. The page behind the dialog does not scroll.' } },
  },
  render: () => (
    <DialogDemo triggerLabel="Terms of service" title="Terms of service" widthMax="600px">
      {() => (
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <Body key={i}>{LOREM}</Body>
          ))}
        </>
      )}
    </DialogDemo>
  ),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DialogDemo triggerLabel="Narrow (320px)" title="Heads up" widthMax="320px">
      {(close) => (
        <>
          <Body>A narrow dialog for short messages.</Body>
          <Actions>
            <ActionButton variant="primary" label="OK" onClick={close} />
          </Actions>
        </>
      )}
    </DialogDemo>
  ),
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <DialogDemo triggerLabel="Wide (900px)" title="Release notes" widthMax="900px">
      {() => (
        <>
          <Body>{LOREM}</Body>
          <Body>{LOREM}</Body>
        </>
      )}
    </DialogDemo>
  ),
}`,...L.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story:
          'Real-world pattern: \`Dialog\` with \`Grid\`, \`Typography\` and \`Form\`. The fake request takes 1s and fails above 1000 credits. The form is remounted via \`key\` after each submit, and state is reset 300ms after closing.',
      },
    },
  },
  render: () => <BalanceAddDemo />,
}`,...B.parameters?.docs?.source}}}})))()}H();export{B as BalanceAddForm,A as ConfirmDelete,k as Default,M as FormDialog,F as LongScrollableContent,I as Narrow,N as SavingWithLoader,P as ShareLink,j as Success,L as Wide,V as __namedExportsOrder,C as default};