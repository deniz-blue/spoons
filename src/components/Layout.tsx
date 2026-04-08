import { Box, Container, Stack, Tabs } from "@mantine/core";
import { Settings } from "./Settings";
import { Dashboard } from "./Dashboard";

export const Layout = () => {
	return (
		<Box bg="dark" h="100%">
			<style children={`
				html, body, #root {
					height: 100%;
				}
			`} />

			<Container size="sm" bg="dark.7" h="100%" p={0}>
				<Tabs defaultValue={"home"}>
					<Tabs.List grow>
						<Tabs.Tab value="home" leftSection="🏠">Home</Tabs.Tab>
						<Tabs.Tab value="settings" leftSection="⚙️">Settings</Tabs.Tab>
					</Tabs.List>

					<Box p="md">
						<Tabs.Panel value="home">
							<Dashboard />
						</Tabs.Panel>
						<Tabs.Panel value="settings">
							<Settings />
						</Tabs.Panel>
					</Box>
				</Tabs>
			</Container>
		</Box>
	)
};
