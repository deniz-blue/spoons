import { Button, Group, Paper, SimpleGrid, Stack, Text } from "@mantine/core"
import { useAppStore, type Activity } from "../state/useAppStore"
import { useId } from "react"
import { useReward } from "react-rewards";

export const Dashboard = () => {
	return (
		<Stack gap="3rem">
			<Overview />
			<ActivityInvokeList />
			<UnitInvoke />
		</Stack>
	)
}

export const Overview = () => {
	const day = new Date().toISOString().split("T")[0];
	const dayPretty = new Date().toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
	const max = useAppStore((state) => state.dailySpoons);
	const current = useAppStore((state) => state.spoonsPerDay[day]) ?? max;

	return (
		<Stack gap="xs">
			<Stack gap={0} align="center">
				<Text c="dimmed" size="xs" fw="bold" mb="sm">
					{dayPretty}
				</Text>
				<Text fw="bolder">
					<Text inline inherit span c={current < 0 ? "red" : "green"} fz="h1">
						{current}
					</Text>
					<Text inline inherit span fz="h4">
						{` / ${max}`}
					</Text>
				</Text>
				<Text c="dimmed" size="xs">
					spoons
				</Text>
			</Stack>
		</Stack>
	)
}

export const UnitInvoke = () => {
	return (
		<Stack gap="xs" align="center">
			<Text fz="sm" c="dimmed">
				Manual adjustment
			</Text>
			<Group gap="xs">
				<ActivityInvokeButton
					activity={{ name: "", value: -1 }}
					withFeedback={false}
				/>
				<Button
					variant="outline"
					color="gray"
					h="auto"
					p="xs"
					onClick={() => {
						useAppStore.setState((state) => {
							const day = new Date().toISOString().split("T")[0];
							return {
								spoonsPerDay: {
									...state.spoonsPerDay,
									[day]: state.dailySpoons,
								}
							}
						});
					}}
				>
					Reset
				</Button>
				<ActivityInvokeButton
					activity={{ name: "", value: 1 }}
					withFeedback={false}
				/>
			</Group>
		</Stack>
	)
};

export const ActivityInvokeList = () => {
	const activities = useAppStore((state) => state.presetActivities);

	return (
		<Stack gap="xs">
			<SimpleGrid
				cols={{ base: 2, sm: 3, md: 4 }}
				spacing="xs"
				verticalSpacing="xs"
			>
				{activities.map((activity, i) => (
					<ActivityInvokeButton key={i} activity={activity} />
				))}
			</SimpleGrid>
		</Stack>
	)
}

export const ActivityInvokeButton = ({
	activity,
	withFeedback = true,
}: {
	activity: Activity;
	withFeedback?: boolean;
}) => {
	const id = useId();
	const { reward } = useReward(id, "confetti", { zIndex: 9999 });

	return (
		<Button
			variant="outline"
			color={activity.value > 0 ? "green" : activity.value < 0 ? "red" : undefined}
			h="auto"
			onClick={() => {
				if (withFeedback) {
					reward();
					navigator.vibrate?.(200);
				}

				useAppStore.setState((state) => {
					const day = new Date().toISOString().split("T")[0];
					const current = state.spoonsPerDay[day] ?? state.dailySpoons;
					return {
						spoonsPerDay: {
							...state.spoonsPerDay,
							[day]: current + activity.value,
						}
					}
				});
			}}
			p={activity.name ? 4 : "xs"}
		>
			<span id={id} />
			<Stack gap={activity.name ? 4 : 0}>
				<Text
					fw="bold"
					c="var(--mantine-color-text)"
					inherit
					span
				>
					{activity.name}
				</Text>
				<Text
					inherit
					span
					c={activity.value > 0 ? "green" : activity.value < 0 ? "red" : undefined}
				>
					{activity.value > 0 ? `+${activity.value}` : activity.value}
				</Text>
			</Stack>
		</Button>
	)
}
