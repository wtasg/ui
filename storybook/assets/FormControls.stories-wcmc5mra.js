import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-OvqikFhn.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-D0dPLEYe.js";import{n as o,t as s}from"./cn-BfzBdSRY.js";import{C as c,S as l,_ as u,a as d,b as f,c as p,d as m,f as h,g,h as _,i as v,l as y,m as b,n as x,o as S,p as C,r as w,s as T,t as E,u as D,v as O,x as k,y as A}from"./SubmitButton-DaZ02PJs.js";var j,M,N;function P(){return(P=t((()=>{j=e(n(),1),o(),M=r(),N=j.forwardRef(({className:e,children:t,...n},r)=>t?(0,M.jsxs)(`div`,{className:s(`relative flex items-center py-4`,e),children:[(0,M.jsx)(`div`,{className:`flex-grow border-t border-neutral-200 dark:border-neutral-800`}),(0,M.jsx)(`span`,{className:`mx-4 flex-shrink text-sm font-medium text-neutral-500 dark:text-neutral-400`,children:t}),(0,M.jsx)(`div`,{className:`flex-grow border-t border-neutral-200 dark:border-neutral-800`})]}):(0,M.jsx)(`hr`,{ref:r,className:s(`border-neutral-200 dark:border-neutral-800`,e),...n})),N.displayName=`FormDivider`})))()}var F,I,L;function R(){return(R=t((()=>{F=e(n(),1),o(),C(),I=r(),L=F.forwardRef(({className:e,label:t,id:n,hasError:r=!1,...i},a)=>{let o=(0,I.jsx)(`select`,{ref:a,id:n,className:s(h,r?`border-red-500 focus:ring-red-500`:`border-neutral-300 dark:border-neutral-700`,e),"aria-label":t?void 0:i[`aria-label`]||`Select option`,...i});return t?(0,I.jsxs)(`div`,{className:`space-y-1.5`,children:[(0,I.jsx)(`label`,{htmlFor:n,className:`text-sm font-medium text-neutral-700 dark:text-neutral-300`,children:t}),o]}):o}),L.displayName=`FormSelect`})))()}var z,B,V,H,U,W,G,K;function q(){return(q=t((()=>{i(),c(),k(),P(),A(),u(),_(),C(),D(),R(),v(),p(),S(),x(),z=r(),B={title:`Forms/Form controls`,component:g,subcomponents:{FormActions:l,FormCheckbox:f,FormDivider:N,FormError:O,FormHint:b,FormInput:m,FormLabel:y,FormSelect:L,FormSpinner:w,FormSuccessMessage:T,FormTextarea:d,SubmitButton:E},parameters:{status:a.status.FormField,layout:`centered`}},V={render:()=>(0,z.jsx)(`div`,{className:`w-96`,children:(0,z.jsxs)(g,{children:[(0,z.jsx)(y,{htmlFor:`story-email`,children:`Email address`}),(0,z.jsx)(m,{id:`story-email`,type:`email`,placeholder:`you@example.com`}),(0,z.jsx)(b,{children:`We only use this for account notifications.`})]})})},H={render:()=>(0,z.jsxs)(`div`,{className:`w-96 space-y-5`,children:[(0,z.jsxs)(g,{children:[(0,z.jsx)(y,{htmlFor:`story-error`,children:`Work email`}),(0,z.jsx)(m,{id:`story-error`,hasError:!0,defaultValue:`not-an-email`,"aria-invalid":`true`}),(0,z.jsx)(O,{children:`Please enter a valid email address.`})]}),(0,z.jsxs)(g,{children:[(0,z.jsx)(y,{htmlFor:`story-textarea`,children:`Message`}),(0,z.jsx)(d,{id:`story-textarea`,hasError:!0,defaultValue:`Too short`,"aria-invalid":`true`}),(0,z.jsx)(O,{children:`Message must be at least 10 characters.`})]}),(0,z.jsxs)(g,{children:[(0,z.jsx)(y,{htmlFor:`story-select`,children:`Role`}),(0,z.jsxs)(L,{id:`story-select`,hasError:!0,defaultValue:`member`,children:[(0,z.jsx)(`option`,{value:`admin`,children:`Admin`}),(0,z.jsx)(`option`,{value:`member`,children:`Member`})]}),(0,z.jsx)(O,{children:`Select an available role.`})]})]})},U={render:()=>(0,z.jsxs)(`div`,{className:`w-96 space-y-4`,children:[(0,z.jsx)(f,{id:`story-newsletter`,name:`newsletter`,label:`Send me product updates`}),(0,z.jsx)(f,{id:`story-terms`,name:`terms`,hasError:!0,defaultChecked:!0,children:`I agree to the terms and privacy policy`}),(0,z.jsx)(f,{id:`story-unlabelled`,name:`unlabelled`})]})},W={render:()=>(0,z.jsxs)(`div`,{className:`w-96 space-y-4`,children:[(0,z.jsx)(N,{children:`or continue with email`}),(0,z.jsx)(N,{}),(0,z.jsx)(T,{children:`Your changes were saved successfully.`}),(0,z.jsxs)(`div`,{className:`flex items-center gap-3 text-sm text-neutral-600`,children:[(0,z.jsx)(w,{}),`Loading form state`]})]})},G={render:()=>(0,z.jsxs)(`div`,{className:`w-96 space-y-4`,children:[(0,z.jsxs)(l,{children:[(0,z.jsx)(E,{children:`Save changes`}),(0,z.jsx)(E,{priority:`tertiary`,children:`Cancel`})]}),(0,z.jsx)(l,{children:(0,z.jsx)(E,{loading:!0,loadingLabel:`Saving...`,children:`Save changes`})})]})},K=[`CompleteField`,`ValidationStates`,`Checkboxes`,`DividersAndMessages`,`Actions`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96">
            <FormField>
                <FormLabel htmlFor="story-email">Email address</FormLabel>
                <FormInput id="story-email" type="email" placeholder="you@example.com" />
                <FormHint>We only use this for account notifications.</FormHint>
            </FormField>
        </div>
    ),
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96 space-y-5">
            <FormField>
                <FormLabel htmlFor="story-error">Work email</FormLabel>
                <FormInput
                    id="story-error"
                    hasError
                    defaultValue="not-an-email"
                    aria-invalid="true"
                />
                <FormError>Please enter a valid email address.</FormError>
            </FormField>
            <FormField>
                <FormLabel htmlFor="story-textarea">Message</FormLabel>
                <FormTextarea
                    id="story-textarea"
                    hasError
                    defaultValue="Too short"
                    aria-invalid="true"
                />
                <FormError>Message must be at least 10 characters.</FormError>
            </FormField>
            <FormField>
                <FormLabel htmlFor="story-select">Role</FormLabel>
                <FormSelect id="story-select" hasError defaultValue="member">
                    <option value="admin">Admin</option>
                    <option value="member">Member</option>
                </FormSelect>
                <FormError>Select an available role.</FormError>
            </FormField>
        </div>
    ),
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96 space-y-4">
            <FormCheckbox id="story-newsletter" name="newsletter" label="Send me product updates" />
            <FormCheckbox id="story-terms" name="terms" hasError defaultChecked>
                I agree to the terms and privacy policy
            </FormCheckbox>
            <FormCheckbox id="story-unlabelled" name="unlabelled" />
        </div>
    ),
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96 space-y-4">
            <FormDivider>or continue with email</FormDivider>
            <FormDivider />
            <FormSuccessMessage>Your changes were saved successfully.</FormSuccessMessage>
            <div className="flex items-center gap-3 text-sm text-neutral-600">
                <FormSpinner />
                Loading form state
            </div>
        </div>
    ),
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
    render: () => (
        <div className="w-96 space-y-4">
            <FormActions>
                <SubmitButton>Save changes</SubmitButton>
                <SubmitButton priority="tertiary">Cancel</SubmitButton>
            </FormActions>
            <FormActions>
                <SubmitButton loading loadingLabel="Saving...">
                    Save changes
                </SubmitButton>
            </FormActions>
        </div>
    ),
}`,...G.parameters?.docs?.source}}}})))()}q();export{G as Actions,U as Checkboxes,V as CompleteField,W as DividersAndMessages,H as ValidationStates,K as __namedExportsOrder,B as default};