import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,ot as n,st as r,w as i}from"./iframe-CylUjX0p.js";import{n as a,t as o}from"./TextBox-DpfFZOPQ.js";import{n as s,t as c}from"./Button-DYhNINqh.js";import{n as l,t as u}from"./Input-B8j8kShE.js";import{n as d,t as f}from"./Select-DDgo2Z_t.js";import{n as p,t as m}from"./Calendar-BcESh516.js";import{n as h,t as g}from"./Form-BqI92QNR.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{n(),_=t(),c(),m(),u(),f(),o(),g(),v=i(),r(),{action:y}=__STORYBOOK_MODULE_ACTIONS__,b={title:`Form/Form`,component:h,parameters:{layout:`centered`,docs:{description:{component:"\nThe Form component handles submission with validation support. On submit it triggers validation on every field, then passes each field's `value` and `error` to `onSubmit`.\n\nIt also renders its own feedback below the fields: `errorMsg` when `isError`, a loading indicator when `isPending`, and `successMsg` when `isSuccess`.\n\nField `name` values are used as element ids, so each story uses its own prefix to keep them unique on the docs page.\n\n```tsx\nimport { Form } from 'najwer23morsels/lib/form';\n```\n      "}}},tags:[`autodocs`],args:{onSubmit:y(`submit`),isError:!1,isPending:!1,isSuccess:!1,errorMsg:void 0,successMsg:void 0},decorators:[e=>(0,v.jsx)(`div`,{style:{width:`320px`},children:(0,v.jsx)(e,{})})]},x=e=>Object.values(e).some(({error:e})=>e),S=(e=800)=>{let[t,n]=(0,_.useState)(!1),[r,i]=(0,_.useState)(!1),[a,o]=(0,_.useState)(!1),s=(0,_.useRef)(null);return(0,_.useEffect)(()=>()=>{s.current&&clearTimeout(s.current)},[]),{isSuccess:t,isError:r,isPending:a,onSubmit:t=>{n(!1),i(!1),o(!0),s.current=setTimeout(()=>{o(!1),y(`Form:`)(t),x(t)?(y(`Form has errors`)(),i(!0)):(y(`Form submitted`)(),n(!0))},e)}}},C=({label:e=`Submit`})=>(0,v.jsx)(s,{type:`submit`,variant:`primary`,height:`40px`,width:`100%`,children:(0,v.jsx)(a,{mobileSize:16,desktopSize:16,color:`inherit`,children:e})}),w={args:{errorMsg:`Form has errors`,successMsg:`Form submitted`},render:function(e){let t=S(500);return(0,v.jsxs)(h,{...e,...t,children:[(0,v.jsx)(l,{label:`Email`,type:`text`,name:`defaultEmail`,validatorOptions:[{type:`empty`},{type:`email`}]}),(0,v.jsx)(l,{label:`Password`,type:`password`,name:`defaultPass`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(d,{options:[{value:`1`,label:`Test1`},{value:`2`,label:`Test2`}],label:`Select`,name:`defaultSelect`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(p,{name:`defaultCalendar`,label:`Calendar`,initialValue:`2020-03-03`}),(0,v.jsx)(l,{kind:`textarea`,label:`Message`,type:`text`,name:`defaultMsg`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(C,{})]})}},T={parameters:{docs:{description:{story:`A minimal login form. Submit with empty fields to see validation.`}}},args:{errorMsg:`Check your email and password`,successMsg:`Logged in`},render:function(e){let t=S();return(0,v.jsxs)(h,{...e,...t,children:[(0,v.jsx)(l,{label:`Email`,type:`email`,name:`loginEmail`,autoComplete:`email`,validatorOptions:[{type:`empty`},{type:`email`}]}),(0,v.jsx)(l,{label:`Password`,type:`password`,name:`loginPassword`,autoComplete:`current-password`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(C,{label:`Log in`})]})}},E={parameters:{docs:{description:{story:`Text fields, a select and a textarea.`}}},args:{errorMsg:`Please fill in all fields`,successMsg:`Message sent`},render:function(e){let t=S();return(0,v.jsxs)(h,{...e,...t,children:[(0,v.jsx)(l,{label:`Name`,type:`text`,name:`contactName`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(l,{label:`Email`,type:`email`,name:`contactEmail`,validatorOptions:[{type:`empty`},{type:`email`}]}),(0,v.jsx)(d,{options:[{value:`support`,label:`Support`},{value:`sales`,label:`Sales`},{value:`other`,label:`Other`}],label:`Topic`,name:`contactTopic`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(l,{kind:`textarea`,label:`Message`,type:`text`,name:`contactMsg`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(C,{label:`Send message`})]})}},D={parameters:{docs:{description:{story:`A form with a Calendar field.`}}},args:{errorMsg:`Please choose a valid date`,successMsg:`Booked`},render:function(e){let t=S();return(0,v.jsxs)(h,{...e,...t,children:[(0,v.jsx)(l,{label:`Full name`,type:`text`,name:`bookingName`,validatorOptions:[{type:`empty`}]}),(0,v.jsx)(p,{name:`bookingDate`,label:`Date`,initialValue:`2026-11-04`}),(0,v.jsx)(C,{label:`Book`})]})}},O={parameters:{docs:{description:{story:"Two actions: `secondary` for the safe action, `primary` for submit."}}},args:{errorMsg:`Form has errors`,successMsg:`Saved`},render:function(e){let t=S();return(0,v.jsxs)(h,{...e,...t,children:[(0,v.jsx)(l,{label:`Display name`,type:`text`,name:`cancelName`,validatorOptions:[{type:`empty`}]}),(0,v.jsxs)(`div`,{style:{display:`flex`,gap:`8px`},children:[(0,v.jsx)(s,{type:`button`,variant:`secondary`,height:`40px`,width:`100%`,onClick:y(`cancel`),children:(0,v.jsx)(a,{mobileSize:16,desktopSize:16,color:`inherit`,children:`Cancel`})}),(0,v.jsx)(C,{label:`Save`})]})]})}},k={parameters:{docs:{description:{story:"Static `isPending` state. `Form` shows its own loading indicator."}}},args:{isPending:!0},render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(l,{label:`Email`,type:`email`,name:`pendingEmail`,defaultValue:`jane@example.com`}),(0,v.jsx)(C,{})]})},A={parameters:{docs:{description:{story:"Static `isSuccess` state."}}},args:{isSuccess:!0,successMsg:`Form submitted`},render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(l,{label:`Email`,type:`email`,name:`successEmail`,defaultValue:`jane@example.com`}),(0,v.jsx)(C,{})]})},j={parameters:{docs:{description:{story:"Static `isError` state."}}},args:{isError:!0,errorMsg:`Form has errors`},render:e=>(0,v.jsxs)(h,{...e,children:[(0,v.jsx)(l,{label:`Email`,type:`email`,name:`errorEmail`,defaultValue:`not-an-email`}),(0,v.jsx)(C,{})]})},M=[`Default`,`Login`,`Contact`,`Booking`,`WithCancel`,`PendingState`,`SuccessState`,`ErrorState`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: { errorMsg: 'Form has errors', successMsg: 'Form submitted' },
  render: function Render(args) {
    const submit = useFakeSubmit(500);

    return (
      <Form {...args} {...submit}>
        <Input
          label="Email"
          type="text"
          name="defaultEmail"
          validatorOptions={[{ type: 'empty' }, { type: 'email' }]}
        />
        <Input label="Password" type="password" name="defaultPass" validatorOptions={[{ type: 'empty' }]} />
        <Select
          options={[
            { value: '1', label: 'Test1' },
            { value: '2', label: 'Test2' },
          ]}
          label="Select"
          name="defaultSelect"
          validatorOptions={[{ type: 'empty' }]}
        />
        <Calendar name="defaultCalendar" label="Calendar" initialValue="2020-03-03" />
        <Input kind="textarea" label="Message" type="text" name="defaultMsg" validatorOptions={[{ type: 'empty' }]} />
        <SubmitButton />
      </Form>
    );
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'A minimal login form. Submit with empty fields to see validation.' } },
  },
  args: { errorMsg: 'Check your email and password', successMsg: 'Logged in' },
  render: function Render(args) {
    const submit = useFakeSubmit();

    return (
      <Form {...args} {...submit}>
        <Input
          label="Email"
          type="email"
          name="loginEmail"
          autoComplete="email"
          validatorOptions={[{ type: 'empty' }, { type: 'email' }]}
        />
        <Input
          label="Password"
          type="password"
          name="loginPassword"
          autoComplete="current-password"
          validatorOptions={[{ type: 'empty' }]}
        />
        <SubmitButton label="Log in" />
      </Form>
    );
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Text fields, a select and a textarea.' } },
  },
  args: { errorMsg: 'Please fill in all fields', successMsg: 'Message sent' },
  render: function Render(args) {
    const submit = useFakeSubmit();

    return (
      <Form {...args} {...submit}>
        <Input label="Name" type="text" name="contactName" validatorOptions={[{ type: 'empty' }]} />
        <Input
          label="Email"
          type="email"
          name="contactEmail"
          validatorOptions={[{ type: 'empty' }, { type: 'email' }]}
        />
        <Select
          options={[
            { value: 'support', label: 'Support' },
            { value: 'sales', label: 'Sales' },
            { value: 'other', label: 'Other' },
          ]}
          label="Topic"
          name="contactTopic"
          validatorOptions={[{ type: 'empty' }]}
        />
        <Input kind="textarea" label="Message" type="text" name="contactMsg" validatorOptions={[{ type: 'empty' }]} />
        <SubmitButton label="Send message" />
      </Form>
    );
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'A form with a Calendar field.' } },
  },
  args: { errorMsg: 'Please choose a valid date', successMsg: 'Booked' },
  render: function Render(args) {
    const submit = useFakeSubmit();

    return (
      <Form {...args} {...submit}>
        <Input label="Full name" type="text" name="bookingName" validatorOptions={[{ type: 'empty' }]} />
        <Calendar name="bookingDate" label="Date" initialValue="2026-11-04" />
        <SubmitButton label="Book" />
      </Form>
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Two actions: \`secondary\` for the safe action, \`primary\` for submit.' } },
  },
  args: { errorMsg: 'Form has errors', successMsg: 'Saved' },
  render: function Render(args) {
    const submit = useFakeSubmit();

    return (
      <Form {...args} {...submit}>
        <Input label="Display name" type="text" name="cancelName" validatorOptions={[{ type: 'empty' }]} />
        <div style={{ display: 'flex', gap: '8px' }}>
          <Button type="button" variant="secondary" height="40px" width="100%" onClick={action('cancel')}>
            <TextBox mobileSize={16} desktopSize={16} color="inherit">
              Cancel
            </TextBox>
          </Button>
          <SubmitButton label="Save" />
        </div>
      </Form>
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Static \`isPending\` state. \`Form\` shows its own loading indicator.' } },
  },
  args: { isPending: true },
  render: (args) => (
    <Form {...args}>
      <Input label="Email" type="email" name="pendingEmail" defaultValue="jane@example.com" />
      <SubmitButton />
    </Form>
  ),
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Static \`isSuccess\` state.' } },
  },
  args: { isSuccess: true, successMsg: 'Form submitted' },
  render: (args) => (
    <Form {...args}>
      <Input label="Email" type="email" name="successEmail" defaultValue="jane@example.com" />
      <SubmitButton />
    </Form>
  ),
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: { description: { story: 'Static \`isError\` state.' } },
  },
  args: { isError: true, errorMsg: 'Form has errors' },
  render: (args) => (
    <Form {...args}>
      <Input label="Email" type="email" name="errorEmail" defaultValue="not-an-email" />
      <SubmitButton />
    </Form>
  ),
}`,...j.parameters?.docs?.source}}}})))()}N();export{D as Booking,E as Contact,w as Default,j as ErrorState,T as Login,k as PendingState,A as SuccessState,O as WithCancel,M as __namedExportsOrder,b as default};