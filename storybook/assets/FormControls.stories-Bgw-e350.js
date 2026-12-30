import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{M}from"./iframe-CZsiiij6.js";import{t}from"./jsx-runtime-CKGfaFLx.js";import{n as w,t as e}from"./component-meta-4TWt4MV7.js";import{n as E,t as S}from"./cn-7byXUgN7.js";import{_,a as b,c,d,f,g,h,i,l,m,n as T,o,p,r,s,t as C,u,v,y}from"./FormTextarea-BBZkH7Yp.js";import{i as D,n as O,r as k,t as A}from"./SubmitButton-C4psm_mu.js";var j,x,N;function P(){return(P=n((()=>{j=a(M(),1),E(),x=t(),N=j.forwardRef(({className:a,children:n,...M},t)=>n?x.jsxs(`div`,{className:S(`relative flex items-center py-4`,a),children:[x.jsx(`div`,{className:`flex-grow border-t border-ui-neutral-200 dark:border-ui-neutral-800`}),x.jsx(`span`,{className:`mx-4 flex-shrink text-sm font-medium text-ui-neutral-500 dark:text-ui-neutral-400`,children:n}),x.jsx(`div`,{className:`flex-grow border-t border-ui-neutral-200 dark:border-ui-neutral-800`})]}):x.jsx(`hr`,{ref:t,className:S(`border-ui-neutral-200 dark:border-ui-neutral-800`,a),...M})),N.displayName=`FormDivider`})))()}var F,I,L;function R(){return(R=n((()=>{F=a(M(),1),E(),l(),I=t(),L=F.forwardRef(({className:a,label:n,id:M,hasError:t=!1,...w},e)=>{let E=I.jsx(`select`,{ref:e,id:M,className:S(c,t?`border-ui-danger focus:ring-ui-danger`:`border-ui-neutral-300 dark:border-ui-neutral-700`,a),"aria-label":n?void 0:w[`aria-label`]||`Select option`,...w});return n?I.jsxs(`div`,{className:`space-y-1.5`,children:[I.jsx(`label`,{htmlFor:M,className:`text-sm font-medium text-ui-neutral-700 dark:text-ui-neutral-300`,children:n}),E]}):E}),L.displayName=`FormSelect`})))()}var z,B,V,H,U,W,G,K;function q(){return(q=n((()=>{w(),y(),_(),P(),h(),p(),d(),l(),o(),R(),D(),i(),T(),O(),z=t(),B={title:`Forms/Form controls`,component:f,subcomponents:{FormActions:v,FormCheckbox:g,FormDivider:N,FormError:m,FormHint:u,FormInput:s,FormLabel:b,FormSelect:L,FormSpinner:k,FormSuccessMessage:r,FormTextarea:C,SubmitButton:A},parameters:{status:e.status.FormField,layout:`centered`}},V={render:()=>z.jsx(`div`,{className:`w-96`,children:z.jsxs(f,{children:[z.jsx(b,{htmlFor:`story-email`,children:`Email address`}),z.jsx(s,{id:`story-email`,type:`email`,placeholder:`you@example.com`}),z.jsx(u,{children:`We only use this for account notifications.`})]})})},H={render:()=>z.jsxs(`div`,{className:`w-96 space-y-5`,children:[z.jsxs(f,{children:[z.jsx(b,{htmlFor:`story-error`,children:`Work email`}),z.jsx(s,{id:`story-error`,hasError:!0,defaultValue:`not-an-email`,"aria-invalid":`true`}),z.jsx(m,{children:`Please enter a valid email address.`})]}),z.jsxs(f,{children:[z.jsx(b,{htmlFor:`story-textarea`,children:`Message`}),z.jsx(C,{id:`story-textarea`,hasError:!0,defaultValue:`Too short`,"aria-invalid":`true`}),z.jsx(m,{children:`Message must be at least 10 characters.`})]}),z.jsxs(f,{children:[z.jsx(b,{htmlFor:`story-select`,children:`Role`}),z.jsxs(L,{id:`story-select`,hasError:!0,defaultValue:`member`,children:[z.jsx(`option`,{value:`admin`,children:`Admin`}),z.jsx(`option`,{value:`member`,children:`Member`})]}),z.jsx(m,{children:`Select an available role.`})]})]})},U={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsx(g,{id:`story-newsletter`,name:`newsletter`,label:`Send me product updates`}),z.jsx(g,{id:`story-terms`,name:`terms`,hasError:!0,defaultChecked:!0,children:`I agree to the terms and privacy policy`}),z.jsx(g,{id:`story-unlabelled`,name:`unlabelled`})]})},W={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsx(N,{children:`or continue with email`}),z.jsx(N,{}),z.jsx(r,{children:`Your changes were saved successfully.`}),z.jsxs(`div`,{className:`flex items-center gap-3 text-sm text-neutral-600`,children:[z.jsx(k,{}),`Loading form state`]})]})},G={render:()=>z.jsxs(`div`,{className:`w-96 space-y-4`,children:[z.jsxs(v,{children:[z.jsx(A,{children:`Save changes`}),z.jsx(A,{priority:`tertiary`,children:`Cancel`})]}),z.jsx(v,{children:z.jsx(A,{loading:!0,loadingLabel:`Saving...`,children:`Save changes`})})]})},K=[`CompleteField`,`ValidationStates`,`Checkboxes`,`DividersAndMessages`,`Actions`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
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