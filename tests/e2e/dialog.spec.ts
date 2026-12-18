import { expect, test } from "./fixtures";

test.describe("Dialog", () => {
    test("opens with an accessible title and description", async ({ dialog }) => {
        await dialog.openFromTrigger();

        await dialog.expectTitle("Invite teammates");
        await dialog.expectDescription(
            "Share this workspace with people who need access to the project.",
        );
        await dialog.expectButton("Send invite");
    });

    test("closes with Escape and restores focus to the trigger", async ({ dialog }) => {
        await dialog.openFromTrigger();
        await dialog.dismissWithEscape();

        await dialog.expectClosed();
        await expect(dialog.trigger).toBeFocused();
    });

    test("closes from the cancel action", async ({ dialog }) => {
        await dialog.openFromTrigger();
        await dialog.clickButton("Cancel");

        await dialog.expectClosed();
    });
});

test.describe("Dialog / Open", () => {
    test.use({ dialogStory: "Open" });

    test("renders in the open state with destructive actions", async ({ dialog }) => {
        await dialog.expectOpen();
        await dialog.expectTitle("Delete project");
        await dialog.expectDescription(
            "This action cannot be undone. All project data will be permanently removed.",
        );
        await dialog.expectButton("Delete project");
        await dialog.expectButton("Cancel");
    });
});
