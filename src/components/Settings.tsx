import { ActionIcon, Anchor, Button, Divider, Group, Input, NumberInput, Paper, Stack, Text, TextInput } from "@mantine/core";
import { useAppStore, type Activity } from "../state/useAppStore";
import { useState } from "react";

export const Settings = () => {
	return (
		<Stack gap="3rem">
			<DailySpoons />
			<Activities />
			<AddActivity />
			<Developer />
		</Stack>
	)
};

export const DailySpoons = () => {
	const dailySpoons = useAppStore((state) => state.dailySpoons);

	return (
		<Stack gap="xs">
			<Group grow>
				<Stack gap={0}>
					<Input.Label>
						Daily Spoons
					</Input.Label>
					<Input.Description>
						Spoons you get per day
					</Input.Description>
				</Stack>
				<NumberInput
					value={dailySpoons}
					onChange={(v) => useAppStore.setState({ dailySpoons: Number(v || 0) })}
				/>
			</Group>
		</Stack>
	)
};

export const Activities = () => {
	const activities = useAppStore((state) => state.presetActivities);

	return (
		<Stack gap="xs">
			<Divider label="Preset Activities" />
			{!activities.length && (
				<Text c="dimmed" ta="center" fz="sm">
					No preset activities yet. Add some below!
				</Text>
			)}
			<ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
				<Stack gap="xs">
					{activities.map((activity, i) => (
						<li key={i}>
							<ActivityEdit
								value={activity}
								onChange={(updatedActivity) => {
									const newActivities = [...activities];
									newActivities[i] = { ...activity, ...updatedActivity };
									useAppStore.setState({ presetActivities: newActivities });
								}}
								onDelete={() => {
									const newActivities = activities.filter((_, index) => index !== i);
									useAppStore.setState({ presetActivities: newActivities });
								}}
							/>
						</li>
					))}
				</Stack>
			</ul>
		</Stack>
	)
};

export const AddActivity = () => {
	const [draft, setDraft] = useState<Activity>({
		name: "",
		value: -1,
	});

	return (
		<Stack gap="xs">
			<Divider label="Add Activity" />
			<Paper p="xs" withBorder>
				<Stack gap="xs">
					<ActivityEdit value={draft} onChange={(updatedActivity) => setDraft({ ...draft, ...updatedActivity })} />
					<Group grow>
						<Button
							variant="light"
							color="green"
							disabled={!draft.name.trim()}
							onClick={() => {
								useAppStore.setState((state) => ({ presetActivities: [...state.presetActivities, draft] }));
								setDraft({ name: "", value: -1 });
							}}
						>
							Add
						</Button>
					</Group>
				</Stack>
			</Paper>
		</Stack>
	)
};

export const ActivityEdit = ({
	value,
	onChange,
	onDelete,
}: {
	value: Activity;
	onChange: (value: Partial<Activity>) => void;
	onDelete?: () => void;
}) => {
	const increment = () => onChange({ value: value.value + 1 });
	const decrement = () => onChange({ value: value.value - 1 });

	return (
		<Stack>
			<Paper>
				<Group gap="xs" wrap="nowrap">
					<TextInput
						placeholder="Activity name"
						aria-label="Activity name"
						value={value.name}
						onChange={(e) => onChange({ name: e.target.value })}
						flex="1"
					/>
					<ActionIcon.Group>
						<ActionIcon
							variant="default"
							size="input-sm"
							onClick={decrement}
							aria-label="Decrement"
							c="red"
							fw="bolder"
							fz="xl"
						>
							-
						</ActionIcon>
						<ActionIcon.GroupSection
							variant="default"
							size="input-sm"
						>
							<Input
								aria-label={value.value > 0 ? "Spoon reward" : "Spoon cost"}
								value={value.value > 0 ? `+${value.value}` : `${value.value}`}
								onChange={(v) => onChange({
									value: isNaN(Number(v)) ? 0 : Number(v),
								})}
								c={value.value > 0 ? "green" : value.value < 0 ? "red" : undefined}
								variant="unstyled"
								readOnly
								w="3ch"
								ta="center"
								bg="transparent"
								styles={{
									input: {
										textAlign: "inherit",
										color: "inherit",
									},
								}}
							/>
						</ActionIcon.GroupSection>
						<ActionIcon
							variant="default"
							size="input-sm"
							onClick={increment}
							aria-label="Increment"
							c="green"
							fw="bolder"
							fz="xl"
						>
							+
						</ActionIcon>
					</ActionIcon.Group>
					{onDelete && (
						<ActionIcon
							variant="default"
							size="input-sm"
							onClick={onDelete}
							aria-label="Delete activity"
							c="red"
							fw="bolder"
							fz="xl"
						>
							×
						</ActionIcon>
					)}
				</Group>
			</Paper>
		</Stack>
	)
};

export const Developer = () => {
	return (
		<Stack align="end" fz="sm" c="dimmed">
			<Group gap={4}>
				<Anchor
					inherit
					c="dimmed"
					href="https://github.com/deniz-blue/spoons"
				>
					Source code ↗
				</Anchor>
				<Text inline span inherit>{`|`}</Text>
				<Anchor
					inherit
					c="dimmed"
					href="https://github.com/deniz-blue/spoons/issues"
				>
					Report issues ↗
				</Anchor>
			</Group>
		</Stack>
	)
}
