import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{at as t,ot as n,st as r,w as i}from"./iframe-CylUjX0p.js";import{n as a,t as o}from"./Select-DDgo2Z_t.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),s=t(),o(),c=i(),r(),{action:l}=__STORYBOOK_MODULE_ACTIONS__,u=[{value:`pl`,label:`Poland`},{value:`de`,label:`Germany`},{value:`fr`,label:`France`},{value:`es`,label:`Spain`},{value:`it`,label:`Italy`},{value:`cz`,label:`Czechia`},{value:`sk`,label:`Slovakia`},{value:`se`,label:`Sweden`},{value:`no`,label:`Norway`},{value:`pt`,label:`Portugal`}],d={title:`Input/Select`,component:a,parameters:{layout:`centered`,docs:{description:{component:`
Custom select/autocomplete input with a hidden submitted value.

\`\`\`tsx
import { Select } from 'najwer23morsels/lib/Select';
\`\`\`
      `}}},argTypes:{disabled:{control:`boolean`},placeholder:{control:`text`},label:{control:`text`}},tags:[`autodocs`]},f={args:{options:[{value:`1`,label:`Test1`},{value:`2`,label:`Test2`}],label:`Select`,name:`select`,placeholder:`Select`,validatorOptions:[{type:`empty`}],onBlur:(e,t)=>{l(`onBlur`)({inputValue:e.currentTarget.value,...t})}},render:e=>(0,c.jsx)(`div`,{children:(0,c.jsx)(a,{...e})})},p={args:{options:u,label:`Country`,name:`country`,placeholder:`Select a country`,initialValue:{value:`pl`,label:`Poland`},validatorOptions:[{type:`empty`}],onBlur:(e,t)=>{l(`onBlur`)({inputValue:e.currentTarget.value,...t})}},parameters:{docs:{description:{story:`Starts with a selected option. Clicking the input keeps the value and shows all options, not only the selected one.`}}},render:e=>(0,c.jsx)(`div`,{style:{minHeight:320},children:(0,c.jsx)(a,{...e})})},m={args:{options:u,label:`Country (disabled)`,name:`country`,placeholder:`Select is disabled`,initialValue:{value:`de`,label:`Germany`},disabled:!0},render:e=>(0,c.jsx)(`div`,{children:(0,c.jsx)(a,{...e})})},h={args:{options:Array.from({length:100},(e,t)=>({value:String(t+1),label:`Option ${t+1}`})),label:`Long list`,name:`longList`,placeholder:`Scroll or type to filter`},parameters:{docs:{description:{story:`100 options. Check that the dropdown scrolls and filtering stays responsive.`}}},render:e=>(0,c.jsx)(`div`,{style:{minHeight:320},children:(0,c.jsx)(a,{...e})})},g={args:{options:u,label:`Country`,name:`country`,placeholder:`Try typing "an" or "s"`},parameters:{docs:{description:{story:`Typing filters the list by label (case-insensitive). While typing, the submitted value is cleared until an option is picked.`}}},render:e=>(0,c.jsx)(`div`,{style:{minHeight:320},children:(0,c.jsx)(a,{...e})})},_={args:{options:u,label:`Country`,name:`country`,placeholder:`Type "xyz"`,validatorOptions:[{type:`empty`}]},parameters:{docs:{description:{story:"Type text that matches nothing and blur. The dropdown is empty and the `existsInOptions` validator should show an error."}}},render:e=>(0,c.jsx)(`div`,{style:{minHeight:120},children:(0,c.jsx)(a,{...e})})},v={args:{options:u,label:`Required country`,name:`country`,placeholder:`Select a country`,validatorOptions:[{type:`empty`}]},parameters:{docs:{description:{story:`Focus the field and blur it without choosing anything to see the validation error.`}}},render:e=>(0,c.jsx)(`div`,{style:{minHeight:320},children:(0,c.jsx)(a,{...e})})},y=e=>{let[t,n]=(0,s.useState)(null);return(0,c.jsxs)(`form`,{style:{display:`grid`,gap:12,width:280,minHeight:360,alignContent:`start`},onSubmit:t=>{t.preventDefault();let r=new FormData(t.currentTarget);n(String(r.get(e.name)??``))},children:[(0,c.jsx)(a,{...e}),(0,c.jsx)(`button`,{type:`submit`,children:`Submit`}),t!==null&&(0,c.jsxs)(`div`,{children:[`Submitted value: `,t||`(empty)`]})]})},b={args:{options:u,label:`Country`,name:`country`,placeholder:`Select a country`,validatorOptions:[{type:`empty`}]},parameters:{docs:{description:{story:"The hidden input submits the option `value` (for example `pl`), not the visible label (`Poland`)."}}},render:e=>(0,c.jsx)(y,{...e})},x={args:{options:u,label:`Select`,name:`select`},render:e=>(0,c.jsxs)(`div`,{style:{display:`grid`,gap:16,width:280,minHeight:360,alignContent:`start`},children:[(0,c.jsx)(a,{...e,name:`a`,label:`Empty`,placeholder:`Select`}),(0,c.jsx)(a,{...e,name:`b`,label:`With value`,initialValue:{value:`fr`,label:`France`}}),(0,c.jsx)(a,{...e,name:`c`,label:`Disabled`,initialValue:{value:`fr`,label:`France`},disabled:!0})]})},S=[`Default`,`WithInitialValue`,`Disabled`,`LongList`,`TypeToFilter`,`NoMatches`,`Required`,`InForm`,`SideBySide`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { value: '1', label: 'Test1' },
      { value: '2', label: 'Test2' },
    ],
    label: 'Select',
    name: 'select',
    placeholder: 'Select',
    validatorOptions: [{ type: 'empty' }],
    onBlur: (e, data) => {
      action('onBlur')({ inputValue: e.currentTarget.value, ...data });
    },
  },
  render: (args) => (
    <div>
      <Select {...args} />
    </div>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Country',
    name: 'country',
    placeholder: 'Select a country',
    initialValue: { value: 'pl', label: 'Poland' },
    validatorOptions: [{ type: 'empty' }],
    onBlur: (e, data) => {
      action('onBlur')({ inputValue: e.currentTarget.value, ...data });
    },
  },
  parameters: {
    docs: {
      description: {
        story:
          'Starts with a selected option. Clicking the input keeps the value and shows all options, not only the selected one.',
      },
    },
  },
  render: (args) => (
    <div style={{ minHeight: 320 }}>
      <Select {...args} />
    </div>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Country (disabled)',
    name: 'country',
    placeholder: 'Select is disabled',
    initialValue: { value: 'de', label: 'Germany' },
    disabled: true,
  },
  render: (args) => (
    <div>
      <Select {...args} />
    </div>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    options: Array.from({ length: 100 }, (_, i) => ({
      value: String(i + 1),
      label: \`Option \${i + 1}\`,
    })),
    label: 'Long list',
    name: 'longList',
    placeholder: 'Scroll or type to filter',
  },
  parameters: {
    docs: {
      description: {
        story: '100 options. Check that the dropdown scrolls and filtering stays responsive.',
      },
    },
  },
  render: (args) => (
    <div style={{ minHeight: 320 }}>
      <Select {...args} />
    </div>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Country',
    name: 'country',
    placeholder: 'Try typing "an" or "s"',
  },
  parameters: {
    docs: {
      description: {
        story:
          'Typing filters the list by label (case-insensitive). While typing, the submitted value is cleared until an option is picked.',
      },
    },
  },
  render: (args) => (
    <div style={{ minHeight: 320 }}>
      <Select {...args} />
    </div>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Country',
    name: 'country',
    placeholder: 'Type "xyz"',
    validatorOptions: [{ type: 'empty' }],
  },
  parameters: {
    docs: {
      description: {
        story:
          'Type text that matches nothing and blur. The dropdown is empty and the \`existsInOptions\` validator should show an error.',
      },
    },
  },
  render: (args) => (
    <div style={{ minHeight: 120 }}>
      <Select {...args} />
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Required country',
    name: 'country',
    placeholder: 'Select a country',
    validatorOptions: [{ type: 'empty' }],
  },
  parameters: {
    docs: {
      description: {
        story: 'Focus the field and blur it without choosing anything to see the validation error.',
      },
    },
  },
  render: (args) => (
    <div style={{ minHeight: 320 }}>
      <Select {...args} />
    </div>
  ),
}`,...v.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Country',
    name: 'country',
    placeholder: 'Select a country',
    validatorOptions: [{ type: 'empty' }],
  },
  parameters: {
    docs: {
      description: {
        story: 'The hidden input submits the option \`value\` (for example \`pl\`), not the visible label (\`Poland\`).',
      },
    },
  },
  render: (args) => <FormDemo {...args} />,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    options: countries,
    label: 'Select',
    name: 'select',
  },
  render: (args) => (
    <div style={{ display: 'grid', gap: 16, width: 280, minHeight: 360, alignContent: 'start' }}>
      <Select {...args} name="a" label="Empty" placeholder="Select" />
      <Select {...args} name="b" label="With value" initialValue={{ value: 'fr', label: 'France' }} />
      <Select {...args} name="c" label="Disabled" initialValue={{ value: 'fr', label: 'France' }} disabled />
    </div>
  ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{f as Default,m as Disabled,b as InForm,h as LongList,_ as NoMatches,v as Required,x as SideBySide,g as TypeToFilter,p as WithInitialValue,S as __namedExportsOrder,d as default};