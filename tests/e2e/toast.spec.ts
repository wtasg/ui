import { test } from "./fixtures";

test.describe("Toast", () => {
    test("renders title, description, and close action", async ({ toast }) => {
        await toast.expectToast("Changes saved", "Your component changes were saved locally.");
    });
});

test.describe("Toast / Variants", () => {
    test.use({ toastStory: "Variants" });

    test("renders all visual variants", async ({ toast }) => {
        await toast.expectToast("Build complete", "The package was built successfully.");
        await toast.expectToast("Deprecated prop", "Replace `variant` with `priority`.");
        await toast.expectToast("Upload failed", "Check your connection and try again.");
    });
});

test.describe("Toast / With action", () => {
    test.use({ toastStory: "WithAction" });

    test("renders its action alongside the close control", async ({ toast }) => {
        await toast.expectToast("File archived", "The document moved to the archive.");
        await toast.expectAction("Undo");
    });
});
