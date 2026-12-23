import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{N as t,P as n}from"./iframe-Dpyg3pUJ.js";import{n as r,t as i}from"./component-meta-CJ1Aa4d6.js";import{n as a,t as o}from"./ContactForm-lwMnCx3i.js";var s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{t(),r(),a(),n(),{expect:s,screen:c,userEvent:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Forms/Contact form`,component:o,parameters:{status:i.status.ContactForm,layout:`centered`},args:{onSubmit:async()=>{await new Promise(e=>setTimeout(e,400))}}},f={},p={args:{defaultValues:{name:`Ada Lovelace`,email:`ada@example.com`,subject:`Partnership inquiry`,message:`I would like to learn more about integrating the component library.`,consent:!0}}},m={args:{onSubmit:()=>new Promise(()=>void 0)},play:async({canvasElement:e})=>{let t=u(e);await l.type(t.getByLabelText(`Name`),`Ada Lovelace`),await l.type(t.getByLabelText(`Email`),`ada@example.com`),await l.type(t.getByLabelText(`Message`),`I would like to learn more about the library.`),await l.click(t.getByRole(`checkbox`,{name:`I agree to be contacted regarding my inquiry.`})),await l.click(t.getByRole(`button`,{name:`Send Message`})),await s(t.getByRole(`button`,{name:`Sending...`})).toBeDisabled()}},h={args:{onSubmit:async()=>void 0},play:async({canvasElement:e})=>{let t=u(e);await l.type(t.getByLabelText(`Name`),`Ada Lovelace`),await l.type(t.getByLabelText(`Email`),`ada@example.com`),await l.type(t.getByLabelText(`Subject`),`Partnership inquiry`),await l.type(t.getByLabelText(`Message`),`I would like to learn more about the library.`),await l.click(t.getByRole(`checkbox`,{name:`I agree to be contacted regarding my inquiry.`})),await l.click(t.getByRole(`button`,{name:`Send Message`})),await s(await c.findByText(`Your message has been sent successfully.`)).toBeVisible(),await s(t.getByLabelText(`Name`)).toHaveValue(``)}},g={args:{onSubmit:async()=>{throw Error(`Network unavailable`)},failureMessage:`We could not send your message. Please try again.`}},_={args:{disabled:!0,defaultValues:{name:`Ada Lovelace`,email:`ada@example.com`}}},v={args:{submitLabel:`Request a demo`,submittingLabel:`Requesting...`,successMessage:`Thanks! Our team will reach out shortly.`}},y=[`Default`,`Prefilled`,`Submitting`,`Interactive`,`SubmitFailure`,`Disabled`,`CustomMessages`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
    args: {
        defaultValues: {
            name: "Ada Lovelace",
            email: "ada@example.com",
            subject: "Partnership inquiry",
            message: "I would like to learn more about integrating the component library.",
            consent: true,
        },
    },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: {
        onSubmit: () => new Promise(() => undefined),
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace");
        await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
        await userEvent.type(
            canvas.getByLabelText("Message"),
            "I would like to learn more about the library.",
        );
        await userEvent.click(
            canvas.getByRole("checkbox", { name: "I agree to be contacted regarding my inquiry." }),
        );
        await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));

        await expect(canvas.getByRole("button", { name: "Sending..." })).toBeDisabled();
    },
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
    args: {
        onSubmit: async () => undefined,
    },
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);

        await userEvent.type(canvas.getByLabelText("Name"), "Ada Lovelace");
        await userEvent.type(canvas.getByLabelText("Email"), "ada@example.com");
        await userEvent.type(canvas.getByLabelText("Subject"), "Partnership inquiry");
        await userEvent.type(
            canvas.getByLabelText("Message"),
            "I would like to learn more about the library.",
        );
        await userEvent.click(
            canvas.getByRole("checkbox", { name: "I agree to be contacted regarding my inquiry." }),
        );
        await userEvent.click(canvas.getByRole("button", { name: "Send Message" }));

        await expect(
            await screen.findByText("Your message has been sent successfully."),
        ).toBeVisible();
        await expect(canvas.getByLabelText("Name")).toHaveValue("");
    },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
    args: {
        onSubmit: async () => {
            throw new Error("Network unavailable");
        },
        failureMessage: "We could not send your message. Please try again.",
    },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    args: {
        disabled: true,
        defaultValues: {
            name: "Ada Lovelace",
            email: "ada@example.com",
        },
    },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    args: {
        submitLabel: "Request a demo",
        submittingLabel: "Requesting...",
        successMessage: "Thanks! Our team will reach out shortly.",
    },
}`,...v.parameters?.docs?.source}}}})))()}b();export{v as CustomMessages,f as Default,_ as Disabled,h as Interactive,p as Prefilled,g as SubmitFailure,m as Submitting,y as __namedExportsOrder,d as default};