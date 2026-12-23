import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{M as n}from"./iframe-Dpyg3pUJ.js";import{t as r}from"./jsx-runtime-tLXMZmm6.js";import{n as i,t as a}from"./component-meta-CJ1Aa4d6.js";import{n as o,t as s}from"./cn-Cz78dBHe.js";import{_ as c,a as l,c as u,d,f,g as p,h as m,i as h,l as g,m as _,n as v,o as y,p as b,r as x,s as S,t as C,u as w,v as T,y as E}from"./FormTextarea-fl8PQvxp.js";import{i as D,n as O,r as k,t as A}from"./SubmitButton-2ZDB95RJ.js";var j,M,N;function P(){return(P=t((()=>{j=e(n(),1),o(),M=r(),N=j.forwardRef(({className:e,children:t,...n},r)=>t?M.jsxs(`div`,{className:s(`relative flex items-center py-4`,e),children:[M.jsx(`div`,{className:`flex-grow border-t border-neutral-200 dark:border-neutral-800`}),M.jsx(`span`,{className:`mx-4 flex-shrink text-sm font-medium text-neutral-500 dark:text-neutral-400`,children:t}),M.jsx(`div`,{className:`flex-grow border-t border-neutral-200 dark:border-neutral-800`})]}):M.jsx(`hr`,{ref:r,className:s(`border-neutral-200 dark:border-neutral-800`,e),...n})),N.displayName=`FormDivider`})))()}var F,I,L;function R(){return(R=t((()=>{F=e(n(),1),o(),g(),I=r(),L=F.forwardRef(({className:e,label:t,id:n,hasError:r=!1,...i},a)=>{let o=I.jsx(`select`,{ref:a,id:n,className:s(u,r?`border-red-500 focus:ring-red-500`:`border-neutral-300 dark:border-neutral-700`,e),"aria-label":t?void 0:i[`aria-label`]||`Select option`,...i});return t?I.jsxs(`div`,{className:`space-y-1.5`,children:[I.jsx(`label`,{htmlFor:n,className:`text-sm font-medium text-neutral-700 dark:text-neutral-300`,children:t}),o]}):o}),L.displayName=`FormSelect`})))()}var z,B,V,H,U,W,G,K;function q(){return(q=t((()=>{i(),E(),c(),P(),m(),b(),d(),g(),y(),R(),D(),h(),v(),O(),z=r(),B={title:`Forms/Form controls`,component:f,subcomponents:{FormActions:T,FormCheckbox:p,FormDivider:N,FormError:_,FormHint:w,FormInput:S,FormLabel:l,FormSelect:L,FormSpinner:k,FormSuccessMessage:x,FormTextarea:C,SubmitButton:A},parameters:{status:a.status.FormField,layout:`centered`}},V={render:()=>z.jsx(`div`,{className:`w-96`,children:z.jsxs(f,{children:[z.jsx(l,{htmlFor:`story-email`,children:`Email address`}),z.jsx(S,{id:`story-email`,type:`email`,placeholder:`you@example.com`}),z.jsx(w,{children:`We only use this for account notifications.`})]})})},H={render:()=>z.jsxs(`div`,{className:`w-96 space-y-5`,children:[z.jsxs(f,{children:[z.jsx(l,{htmlFor:`story-error`,children:`Work email`}),z.jsx(S,{id:`story-error`,hasError:!0,defaultValue:`not-an-email`,"aria-invalid":`true`}),z.jsx(_,{children:`Please enter a valid email address.`})]}),z.jsxs(f,{children:[z.jsx(l,{htmlFor:`story-textarea`,children:`Message`}),z.jsx(C,{id:`story-textarea`,hasError:!0,defaultValue:`Too short`,"aria-invalid":`true`}),z.jsx(_,{children:`Message must be at least 10 characters.`})]}),z.jsxs(f,{children:[z.jsx(l,{htmlFor:`story-select`,children:`Role`}),z.jsxs(L,{id:`story-select`,hasError:!0,defaultValue:`member`,children:[z.jsx(`option`,{value:`admin`,children:`Admin`}),z.jsx(`option`,{value:`member`,children:`Member`})]}),z.jsx(_,{children:`Select an available role.`})]})]})},U={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsx(p,{id:`story-newsletter`,name:`newsletter`,label:`Send me product updates`}),z.jsx(p,{id:`story-terms`,name:`terms`,hasError:!0,defaultChecked:!0,children:`I agree to the terms and privacy policy`}),z.jsx(p,{id:`story-unlabelled`,name:`unlabelled`})]})},W={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsx(N,{children:`or continue with email`}),z.jsx(N,{}),z.jsx(x,{children:`Your changes were saved successfully.`}),z.jsxs(`div`,{className:`flex items-center gap-3 text-sm text-neutral-600`,children:[z.jsx(k,{}),`Loading form state`]})]})},G={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsxs(T,{children:[z.jsx(A,{children:`Save changes`}),z.jsx(A,{priority:`tertiary`,children:`Cancel`})]}),z.jsx(T,{children:z.jsx(A,{loading:!0,loadingLabel:`Saving...`,children:`Save changes`})})]})},K=[`CompleteField`,`ValidationStates`,`Checkboxes`,`DividersAndMessages`,`Actions`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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