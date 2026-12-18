import type { Preview } from "@storybook/react-vite";
import "../src/packages/ui/src/styles/globals.css";

const preview: Preview = {
    tags: ["autodocs"],
    parameters: {
        layout: "centered",
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
};

export default preview;
