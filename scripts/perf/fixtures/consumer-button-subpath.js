import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@wtasnorg/ui/primitives/Button";

const container = document.getElementById("root");
if (container) {
    createRoot(container).render(createElement(Button, { priority: "primary" }, "Save"));
}
