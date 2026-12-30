import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{A as t,a,j as r,o}from"./blocks-DPnGXXjX.js";import{t as e}from"./jsx-runtime-CKGfaFLx.js";function i(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,table:`table`,tbody:`tbody`,td:`td`,th:`th`,thead:`thead`,tr:`tr`,ul:`ul`,...r(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`Guides/Offering Comparison`}),`
`,c.jsx(t.h1,{id:`offering-comparison`,children:`Offering Comparison`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`OfferingComparison`}),` composes cards for comparing two to five (or more) product offerings, plans, or packages. The group owns the shared display title and minimum card height, while consumers compose each card from optional media, body, footer, badges, ribbons, and actions.`]}),`
`,c.jsx(t.h2,{id:`composition`,children:`Composition`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import {
    OfferingCard,
    OfferingCardActions,
    OfferingCardBody,
    OfferingCardFooter,
    OfferingCardMedia,
    OfferingComparison,
} from "@wtasnorg/ui";

function openDetailsDialog() {
    // Open the consumer-owned Dialog or Popover.
}

function acceptTeamPlan() {
    // Persist the selection in consumer state.
}

export function Pricing() {
    return (
        <OfferingComparison title="Find the right plan for your team" height="normal">
            <OfferingCard>
                <OfferingCardBody>
                    <h3>Starter</h3>
                    <p>$0 per month</p>
                </OfferingCardBody>
                <OfferingCardFooter>
                    <OfferingCardActions
                        actions={[
                            {
                                id: "starter-guide",
                                kind: "link",
                                label: "Read the guide",
                                href: "/guides/getting-started",
                            },
                        ]}
                    />
                </OfferingCardFooter>
            </OfferingCard>

            <OfferingCard recommended>
                <OfferingCardBody>
                    <h3>Team</h3>
                    <p>$24 per seat / month</p>
                </OfferingCardBody>
                <OfferingCardFooter>
                    <OfferingCardActions
                        actions={[
                            {
                                id: "team-details",
                                kind: "popup",
                                label: "Learn more",
                                onSelect: openDetailsDialog,
                            },
                            {
                                id: "team-accept",
                                kind: "action",
                                label: "Accept plan",
                                emphasis: "primary",
                                onSelect: acceptTeamPlan,
                            },
                        ]}
                    />
                </OfferingCardFooter>
            </OfferingCard>
        </OfferingComparison>
    );
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shared title:`}),` `,c.jsx(t.code,{children:`title`}),` renders as a very large display heading (default `,c.jsx(t.code,{children:`h2`}),`; override with `,c.jsx(t.code,{children:`headingAs`}),`). Leave it out when the surrounding page already provides a heading and pass `,c.jsx(t.code,{children:`scrollLabel`}),` to name the scroll region.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Optional regions:`}),` `,c.jsx(t.code,{children:`OfferingCardMedia`}),`, `,c.jsx(t.code,{children:`OfferingCardBody`}),`, and `,c.jsx(t.code,{children:`OfferingCardFooter`}),` are optional, as are tags, ribbons, and card-specific headings. Compose them with existing primitives such as `,c.jsx(t.code,{children:`Badge`}),`, `,c.jsx(t.code,{children:`Heading`}),`, `,c.jsx(t.code,{children:`Text`}),`, and `,c.jsx(t.code,{children:`Icon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Group-owned minimum height:`}),` `,c.jsx(t.code,{children:`height`}),` accepts `,c.jsx(t.code,{children:`"short"`}),` (500px), `,c.jsx(t.code,{children:`"normal"`}),` (700px, default), or `,c.jsx(t.code,{children:`"long"`}),` (900px). The group applies the minimum height to every card through an inherited CSS custom property; cards stretch to match the tallest card in the row and grow with their content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`No internal card scrolling:`}),` Cards never scroll internally. Only the card track scrolls horizontally, with snap points, centered safe alignment, internal padding, and a keyboard-focusable labeled region.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Footer placement:`}),` `,c.jsx(t.code,{children:`OfferingCardFooter`}),` uses flex `,c.jsx(t.code,{children:`mt-auto`}),` to pin actions to the bottom of equal-height cards without removing them from normal layout flow, so growing content cannot overlap the footer.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`recommended-cards`,children:`Recommended cards`}),`
`,c.jsxs(t.p,{children:[`Set `,c.jsx(t.code,{children:`recommended`}),` to apply a primary-colored inset outline without changing layout. The card announces a screen-reader-only `,c.jsx(t.code,{children:`"Recommended"`}),` label by default. Localize it with `,c.jsx(t.code,{children:`recommendedLabel`}),`, or pass `,c.jsx(t.code,{children:`recommendedLabel={null}`}),` when the card already contains an equivalent visible label.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`<OfferingCard recommended recommendedLabel="Empfohlen">
    {/* card content */}
</OfferingCard>

<OfferingCard recommended recommendedLabel={null}>
    <Badge>Most popular</Badge>
    {/* card content */}
</OfferingCard>
`})}),`
`,c.jsx(t.h2,{id:`card-actions`,children:`Card actions`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`OfferingCardActions`}),` renders typed data actions and handles icons, semantics, emphasis, disabled and loading states, and callbacks. It does not own async state, dialogs, or popups.`]}),`
`,c.jsxs(t.table,{children:[c.jsx(t.thead,{children:c.jsxs(t.tr,{children:[c.jsx(t.th,{children:c.jsx(t.code,{children:`kind`})}),c.jsx(t.th,{children:`Rendered element`}),c.jsx(t.th,{children:`Required prop`}),c.jsx(t.th,{children:`Behavior`})]})}),c.jsxs(t.tbody,{children:[c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`link`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`<a>`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`href`})}),c.jsx(t.td,{children:`Same-tab navigation. No external-link icon or new-tab behavior.`})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`popup`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`<button>`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`onSelect`})}),c.jsxs(t.td,{children:[`Native `,c.jsx(t.code,{children:`type="button"`}),`, `,c.jsx(t.code,{children:`aria-haspopup="dialog"`}),`, and a decorative info icon. The consumer owns the dialog.`]})]}),c.jsxs(t.tr,{children:[c.jsx(t.td,{children:c.jsx(t.code,{children:`action`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`<button>`})}),c.jsx(t.td,{children:c.jsx(t.code,{children:`onSelect`})}),c.jsxs(t.td,{children:[`Native `,c.jsx(t.code,{children:`type="button"`}),` for state changes and application-owned behavior.`]})]})]})]}),`
`,c.jsxs(t.p,{children:[`Every action accepts `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`label`}),`, optional `,c.jsx(t.code,{children:`emphasis`}),` (`,c.jsx(t.code,{children:`"primary"`}),` or `,c.jsx(t.code,{children:`"secondary"`}),`, default `,c.jsx(t.code,{children:`"secondary"`}),`), `,c.jsx(t.code,{children:`disabled`}),`, and `,c.jsx(t.code,{children:`loading`}),`. An empty action list renders nothing.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-tsx`,children:`import * as React from "react";
import {
    Button,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    OfferingCard,
    OfferingCardActions,
    OfferingCardBody,
    OfferingCardFooter,
    OfferingComparison,
} from "@wtasnorg/ui";

export function InteractivePlans() {
    const [detailsOpen, setDetailsOpen] = React.useState(false);
    const [selected, setSelected] = React.useState<string | null>(null);

    return (
        <>
            <OfferingComparison title="Choose your plan">
                <OfferingCard>
                    <OfferingCardBody>
                        <h3>Starter</h3>
                    </OfferingCardBody>
                    <OfferingCardFooter>
                        <OfferingCardActions
                            actions={[
                                {
                                    id: "starter-details",
                                    kind: "popup",
                                    label: "Learn more",
                                    onSelect: () => setDetailsOpen(true),
                                },
                                {
                                    id: "starter-accept",
                                    kind: "action",
                                    label: "Accept plan",
                                    emphasis: "primary",
                                    onSelect: () => setSelected("Starter"),
                                },
                            ]}
                        />
                    </OfferingCardFooter>
                </OfferingCard>
            </OfferingComparison>

            <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Starter plan details</DialogTitle>
                        <DialogDescription>
                            The consumer owns the dialog opened by the card action.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button priority="secondary">Close details</Button>
                        </DialogClose>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <p role="status">{selected ? \`\${selected} selected\` : "No plan selected"}</p>
        </>
    );
}
`})})]})}function s(n={}){let{wrapper:t}={...r(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(i,{...n})}):i(n)}var c;function l(){return(l=n((()=>{c=e(),t(),o()})))()}l();export{s as default};