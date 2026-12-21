import type { Meta, StoryObj } from "@storybook/react-vite";
import { Rocket } from "lucide-react";
import componentMeta from "../component-meta.json";
import { Button, Timeline } from "@repo/ui";

const meta = {
    title: "Primitives/Timeline",
    component: Timeline,
    parameters: {
        status: componentMeta.status.Timeline,
        layout: "centered",
    },
    args: {
        items: [{ title: "Event" }],
    },
} satisfies Meta<typeof Timeline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const DeploymentHistory: Story = {
    render: () => (
        <div className="w-[34rem]">
            <Timeline
                items={[
                    {
                        id: "started",
                        title: "Deployment started",
                        timestamp: "10:00",
                        status: "info",
                        description: "Triggered by ada@example.com.",
                    },
                    {
                        id: "build",
                        title: "Build completed",
                        timestamp: "10:02",
                        status: "success",
                        description: "All checks passed in 2 minutes.",
                    },
                    {
                        id: "release",
                        title: "Release promoted",
                        timestamp: "10:04",
                        status: "warning",
                        icon: <Rocket aria-hidden="true" className="h-4 w-4" />,
                        action: <Button size="xs">View release</Button>,
                    },
                    {
                        id: "rollback",
                        title: "Rollback executed",
                        timestamp: "10:08",
                        status: "error",
                        description: "Error rate exceeded the configured threshold.",
                    },
                    {
                        id: "note",
                        title: "Postmortem scheduled",
                    },
                ]}
            />
        </div>
    ),
};
