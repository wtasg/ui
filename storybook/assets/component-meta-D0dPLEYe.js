import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";var t,n,r,i;function a(){return(a=e((()=>{t={Button:`stable`,Card:`stable`,Container:`stable`,Section:`stable`,Grid:`stable`,Stack:`stable`,Heading:`stable`,Text:`stable`,Input:`stable`,Textarea:`stable`,Badge:`stable`,Avatar:`stable`,Divider:`stable`,Dialog:`stable`,DropdownMenu:`stable`,NavigationMenu:`stable`,Tabs:`stable`,Accordion:`stable`,Tooltip:`stable`,Toast:`stable`,HeroSection:`stable`,FeatureSection:`stable`,CardGridSection:`stable`,TestimonialSection:`stable`,BlogGridSection:`stable`,CTASection:`stable`,Footer:`stable`,Navbar:`stable`,StickyHeader:`stable`,ResponsiveWrapper:`stable`,FeatureSectionHeader:`stable`,FeatureChip:`stable`,HorizontalScroller:`stable`,BeverageHeroFeature:`stable`,ProductSideScrollFeature:`stable`,ContactUsFeature:`stable`,ContactForm:`stable`,FormActions:`stable`,FormCheckbox:`stable`,FormDivider:`stable`,FormError:`stable`,FormField:`stable`,FormHint:`stable`,FormInput:`stable`,FormLabel:`stable`,FormSelect:`stable`,FormSpinner:`stable`,FormSuccessMessage:`stable`,FormTextarea:`stable`,SubmitButton:`stable`,"form.types":`stable`,"form.validation":`stable`,useDisclosure:`stable`,useMediaQuery:`stable`,cn:`stable`,StylingHelpers:`stable`,Label:`stable`,Checkbox:`stable`,RadioGroup:`stable`,Select:`stable`,Switch:`stable`,Slider:`stable`,Progress:`stable`,Skeleton:`stable`,Alert:`stable`,Spinner:`stable`,Popover:`stable`,HoverCard:`stable`,Sheet:`stable`,ToggleGroup:`stable`,CommandPalette:`stable`,Calendar:`stable`,DatePicker:`stable`,Combobox:`stable`,ScrollArea:`stable`,Collapsible:`stable`,AspectRatio:`stable`,ThemeProvider:`stable`,Icon:`stable`,"form.integrations":`stable`},n={Button:`Button component for triggering actions or navigating to links, with priorities, shapes, sizes, icons, and loading states.`,Card:`Card component for grouping related content with header, title, description, content, and footer sections.`,Container:`Responsive centered container with configurable maximum widths and horizontal padding.`,Section:`Page section wrapper with configurable vertical spacing, backgrounds, and semantic elements.`,Grid:`Responsive CSS grid layout with configurable column counts and gaps.`,Stack:`Flexbox layout primitive for arranging items vertically or horizontally with consistent spacing.`,Heading:`Semantic heading component with sizes from extra small to extra large and asChild composition support.`,Text:`Typography primitive for body copy with semantic elements, sizes, weights, colors, and leading options.`,Input:`Text input component with sizes and default/error variants.`,Textarea:`Multi-line text input component with default and error variants.`,Badge:`Compact status label with visual variants and sizes.`,Avatar:`User avatar component with image loading, alt-based initials fallback, and multiple sizes.`,Divider:`Horizontal or vertical divider with configurable spacing and optional semantic separator semantics.`,Dialog:`Accessible modal dialog with overlay, portal, header/footer helpers, title, description, and close controls.`,DropdownMenu:`Accessible dropdown menu with groups, labels, shortcuts, checkbox and radio items, submenus, and portals.`,NavigationMenu:`Responsive navigation menu with flyout content, shared trigger styling, viewport, and indicator helpers.`,Tabs:`Accessible tabs with keyboard navigation, disabled triggers, and animated content panels.`,Accordion:`Collapsible content panels with single or multiple expansion modes and a rotating chevron indicator.`,Tooltip:`Accessible hover and focus tooltip with configurable placement and animation.`,Toast:`Notification toast system with provider, viewport, titles, descriptions, actions, close controls, and variants.`,HeroSection:`Page hero section with heading, subtitle, actions, optional background, height, and alignment options.`,FeatureSection:`Responsive feature grid with icon, title, and description items.`,CardGridSection:`Section wrapper with a heading, subtitle, and responsive card grid.`,TestimonialSection:`Testimonial grid with quotes, authors, roles, and optional avatars.`,BlogGridSection:`Blog post grid with default card rendering or a custom renderer.`,CTASection:`Call-to-action banner with default, outline, dark, and gradient variants.`,Footer:`Multi-column page footer with brand content, link columns, social links, and bottom content.`,Navbar:`Responsive navigation header with sticky behavior, desktop links, actions, mobile menu toggle, and custom renderers.`,StickyHeader:`Sticky or inline header with expanded and compact collapsed layouts for brand, navigation, breadcrumbs, and actions.`,ResponsiveWrapper:`Responsive container with desktop, tablet, and mobile layout modes plus an optional interactive preview toolbar.`,FeatureSectionHeader:`Reusable section heading block with subtitle, actions, and alignment options.`,FeatureChip:`Button-style filter chip with default and active variants.`,HorizontalScroller:`Horizontal scroll container with track and item primitives and configurable snap behavior.`,BeverageHeroFeature:`Beverage hero composition with eyebrow, heading, description, actions, and background variants.`,ProductSideScrollFeature:`Product carousel feature with optional category filters, product cards, and view-details callbacks.`,ContactUsFeature:`Contact section composition combining a section heading, card, and ContactForm.`,ContactForm:`Complete contact form with validation, loading state, success and failure messages, and optional reset after submission.`,FormActions:`Flexible action row for form buttons and controls.`,FormCheckbox:`Accessible checkbox field with label, hint, and error support.`,FormDivider:`Form divider with optional centered label text.`,FormError:`Form validation error message with alert semantics.`,FormField:`Layout wrapper for a label, input, hint, and error message.`,FormHint:`Helper text associated with a form field.`,FormInput:`Styled form input with error state and accessibility attributes.`,FormLabel:`Accessible form label with required indicator support.`,FormSelect:`Styled form select with error state and accessibility attributes.`,FormSpinner:`Loading spinner used by form submission controls.`,FormSuccessMessage:`Success status message with form-friendly styling and live region semantics.`,FormTextarea:`Styled form textarea with error state and accessibility attributes.`,SubmitButton:`Submit button with loading and loading-label support built on Button.`,"form.types":`Shared TypeScript data, error, and field-name types for contact forms.`,"form.validation":`Framework-agnostic validation helpers for contact form data and individual fields.`,useDisclosure:`Hook for managing open, close, and toggle disclosure state.`,useMediaQuery:`Hook for subscribing to a CSS media query and returning whether it matches.`,cn:`Utility for merging conditional class names with clsx and deduplicating Tailwind utilities with tailwind-merge.`,Label:`Accessible form label built on Radix Label with optional required indicator.`,Checkbox:`Accessible checkbox with checked, indeterminate, disabled, and form states plus optional label and description.`,RadioGroup:`Mutually exclusive radio group and radio item components with optional labels and descriptions.`,Select:`Accessible custom select built on Radix Select with trigger, portal content, groups, labels, items, and separators.`,Switch:`Accessible on/off switch with optional label, description, and controlled or uncontrolled state.`,Slider:`Accessible single-value or range slider with optional value display and custom formatting.`,Progress:`Accessible determinate or indeterminate progress bar with customizable indicator styling.`,Skeleton:`Animated loading placeholder with rectangle, circle, and text shapes.`,Alert:`Inline semantic alert with info, success, warning, and destructive variants plus title and description helpers.`,Spinner:`Accessible loading spinner with size variants and a screen-reader status label.`,Popover:`Accessible anchored popover with portal content, trigger, anchor, and close helpers.`,HoverCard:`Accessible hover and focus card with portal content and configurable alignment.`,Sheet:`Accessible drawer/sheet built on Radix Dialog with top, bottom, left, and right sides, header, footer, and close controls.`,ToggleGroup:`Accessible single or multiple toggle group with variant and size-aware toggle items.`,CommandPalette:`Accessible command palette dialog with search filtering, grouping, keyboard navigation, and disabled items.`,Calendar:`Accessible month calendar for single date selection with min/max bounds, weekend disabling, and controlled month navigation.`,DatePicker:`Popover date picker combining Calendar with a formatted trigger, optional label, and clear action.`,Combobox:`Searchable combobox with filtering, keyboard navigation, descriptions, disabled options, and optional clear action.`,ScrollArea:`Custom scroll container with styled vertical, horizontal, or bidirectional Radix scrollbars.`,Collapsible:`Accessible collapsible content region with trigger and animated content helpers.`,AspectRatio:`Layout component that constrains children to a fixed width-to-height ratio.`,ThemeProvider:`Provides theme, resolved dark mode, high-contrast, and text-direction state through semantic design tokens and Radix DirectionProvider.`,Icon:`Accessible Lucide icon wrapper that is decorative by default and becomes a labelled image when a label is supplied.`,"form.integrations":`React Hook Form and Zod integration helpers including schema validation, a Zod resolver factory, and the useFormAdapter hook.`},r={Button:`import { Button, ButtonGroup, ButtonLink, IconButton } from "@wtasnorg/ui";

function Example() {
  return (
    <ButtonGroup>
      <Button priority="primary" size="default">Save</Button>
      <Button priority="secondary" size="default">Cancel</Button>
      <ButtonLink href="/docs" priority="tertiary">Docs</ButtonLink>
      <IconButton ariaLabel="Add item" icon={<span aria-hidden="true">+</span>} />
    </ButtonGroup>
  );
}`,Input:`import { Input } from "@wtasnorg/ui";

function Example() {
  return <Input type="text" placeholder="Enter your name..." />;
}`,Tabs:`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@wtasnorg/ui";

function Example() {
  return (
    <Tabs defaultValue="preview">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
      </TabsList>
      <TabsContent value="preview">Preview content</TabsContent>
      <TabsContent value="code">Code content</TabsContent>
    </Tabs>
  );
}`,Dialog:`import { Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@wtasnorg/ui";

function Example() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Example dialog</DialogTitle>
          <DialogDescription>This is a modal dialog example.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button priority="tertiary">Cancel</Button>
          </DialogClose>
          <Button>Confirm</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}`,Accordion:`import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@wtasnorg/ui";

function Example() {
  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It adheres to the WAI-ARIA design pattern.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}`,ContactForm:`import { ContactForm, type ContactFormData } from "@wtasnorg/ui";

async function handleSubmit(data: ContactFormData) {
  await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

function Example() {
  return <ContactForm submitLabel="Send message" onSubmit={handleSubmit} />;
}`,useDisclosure:`import { useDisclosure } from "@wtasnorg/ui";

function Example() {
  const { isOpen, open, close, toggle } = useDisclosure();
  return (
    <div>
      <button onClick={toggle}>Toggle</button>
      {isOpen ? <button onClick={close}>Close</button> : <button onClick={open}>Open</button>}
    </div>
  );
}`,useMediaQuery:`import { useMediaQuery } from "@wtasnorg/ui";

function Example() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return <p>{isMobile ? "Mobile layout" : "Desktop layout"}</p>;
}`,cn:`import { cn } from "@wtasnorg/ui";

function Example({ active }: { active: boolean }) {
  return <div className={cn("rounded-md px-3 py-2", active ? "bg-primary-600 text-white" : "bg-neutral-100")} />;
}`,Checkbox:`import { Checkbox } from "@wtasnorg/ui";

function Example() {
  return (
    <Checkbox
      label="Email notifications"
      description="Receive updates about your account."
      defaultChecked
    />
  );
}`,Select:`import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@wtasnorg/ui";

function Example() {
  return (
    <Select defaultValue="design">
      <SelectTrigger aria-label="Team">
        <SelectValue placeholder="Select a team" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="design">Design</SelectItem>
        <SelectItem value="engineering">Engineering</SelectItem>
      </SelectContent>
    </Select>
  );
}`,CommandPalette:`import { CommandPalette } from "@wtasnorg/ui";

function Example() {
  return (
    <CommandPalette
      defaultOpen
      items={[
        { id: "docs", label: "Open documentation", onSelect: () => console.log("docs") },
        { id: "new", label: "Create project", onSelect: () => console.log("new") },
      ]}
    />
  );
}`,DatePicker:`import { DatePicker } from "@wtasnorg/ui";

function Example() {
  const [date, setDate] = React.useState<Date | null>(new Date());
  return <DatePicker label="Due date" value={date} onChange={setDate} />;
}`,Calendar:`import { Calendar } from "@wtasnorg/ui";

function Example() {
  return <Calendar defaultMonth={new Date(2027, 0, 1)} onChange={(date) => console.log(date)} />;
}`,ThemeProvider:`import { Button, Card, ThemeProvider } from "@wtasnorg/ui";

function Example() {
  return (
    <ThemeProvider theme="dark" contrast="high" direction="rtl">
      <Card>
        <Button>Save changes</Button>
      </Card>
    </ThemeProvider>
  );
}`,Icon:`import { Icon } from "@wtasnorg/ui";
import { Check } from "lucide-react";

function Example() {
  return <Icon icon={Check} label="Saved" className="text-green-600" />;
}`,"form.integrations":`import { contactFormZodSchema, useFormAdapter } from "@wtasnorg/ui";

function Example() {
  const form = useFormAdapter({ schema: contactFormZodSchema });
  return <form onSubmit={form.handleSubmit(console.log)} />;
}`},i={status:t,descriptions:n,examples:r}})))()}export{a as n,i as t};