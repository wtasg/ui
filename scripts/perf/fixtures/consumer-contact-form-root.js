import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { ContactForm } from "@wtasnorg/ui";

const container = document.getElementById("root");
if (container) {
    createRoot(container).render(createElement(ContactForm, { onSubmit: () => {} }));
}
